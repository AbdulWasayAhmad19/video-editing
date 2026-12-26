/**
 * Builds the reel sections from the public Google Drive folder. Server only.
 *
 * Reads Drive's public folder page, so it needs no API key, but the folder must be
 * shared as "Anyone with the link". That page is not an official API: if Google changes
 * it, `readDriveFolder` throws rather than returning an empty list, and the site keeps
 * its last good version.
 */
import type { Reel, ReelSection } from "@/data/portfolio";

/** How often the site may re-read Drive, in seconds. Keep in step with `src/app/page.tsx`. */
const REVALIDATE_SECONDS = 300;
const MAX_DEPTH = 5;

export type DriveEntry = { id: string; name: string; kind: "folder" | "video" };
export type ReadFolder = (id: string) => Promise<DriveEntry[]>;

const decodeHtml = (s: string) =>
  s
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

export function parseFolderPage(html: string): DriveEntry[] {
  if (!html.includes('class="flip-entries"')) throw new Error("Unexpected Google Drive folder page");
  const entries: DriveEntry[] = [];
  for (const chunk of html.split('<div class="flip-entry" id="entry-').slice(1)) {
    const id = chunk.match(/^[\w-]+/)?.[0];
    const name = chunk.match(/class="flip-entry-title">([^<]*)</)?.[1];
    if (!id || name === undefined) throw new Error("Unexpected Google Drive folder entry");
    if (chunk.includes("/drive/folders/")) entries.push({ id, name: decodeHtml(name).trim(), kind: "folder" });
    else if (chunk.includes("/type/video/")) entries.push({ id, name: decodeHtml(name).trim(), kind: "video" });
  }
  return entries;
}

export const readDriveFolder: ReadFolder = async (id) => {
  const res = await fetch(`https://drive.google.com/embeddedfolderview?id=${id}`, {
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Google Drive folder ${id} returned ${res.status}`);
  return parseFolderPage(await res.text());
};

/** "my_new-ad (1).mp4" becomes "my new ad". */
const titleFromFile = (name: string, sectionTitle: string) => {
  const title = name
    .replace(/\.(mp4|mov|m4v|webm|mkv|avi)$/i, "")
    .replace(/\s*\(\d+\)\s*$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return /[^\d\s]/.test(title) ? title : `${sectionTitle} ${title}`.trim();
};

type Found = { file: DriveEntry; path: DriveEntry[] };

async function walk(read: ReadFolder, id: string, path: DriveEntry[] = []): Promise<Found[]> {
  const entries = await read(id);
  const nested = await Promise.all(
    entries.map(async (entry): Promise<Found[]> => {
      if (entry.kind === "video") return [{ file: entry, path }];
      return path.length < MAX_DEPTH ? walk(read, entry.id, [...path, entry]) : [];
    }),
  );
  return nested.flat();
}

/**
 * Merges what is in Drive with the hand-written details in `portfolio.ts`:
 * - a file keeps its written title and text until it is renamed in Drive
 * - a new file goes to its folder's section, first, titled after its file name
 * - a new top-level folder becomes a new section
 * - a file that is no longer in Drive is dropped, and so is a section left empty
 */
export async function getDriveSections(
  sections: ReelSection[],
  drive: { folderId: string; hiddenFiles: string[] },
  read: ReadFolder = readDriveFolder,
): Promise<ReelSection[]> {
  const found = await walk(read, drive.folderId);
  if (found.length === 0) throw new Error("No videos found in the Google Drive folder");

  const written = new Map<string, { reel: Reel; order: number }>();
  sections
    .flatMap((s) => s.reels)
    .forEach((reel, order) => {
      if (reel.driveId) written.set(reel.driveId, { reel, order });
    });

  const result = sections.map((s) => ({ ...s, reels: s.reels.filter((r) => !r.driveId) }));
  const fromDrive = new Map<string, { reel: Reel; order: number }[]>();

  for (const { file, path } of found) {
    if (drive.hiddenFiles.includes(file.id)) continue;

    // The closest folder that is tied to a section wins; otherwise the top-level folder is the section.
    let section = [...path]
      .reverse()
      .map((folder) => result.find((s) => s.driveFolders?.includes(folder.id)))
      .find((s) => s !== undefined);
    if (!section) {
      const id = `drive-${path[0]?.id ?? "more"}`;
      section = result.find((s) => s.id === id);
      if (!section) {
        section = { id, title: path[0]?.name ?? "More work", description: "", reels: [] };
        result.push(section);
      }
    }

    const known = written.get(file.id);
    const renamed = known !== undefined && known.reel.driveName !== file.name;
    const title = titleFromFile(file.name, section.title);
    const reel: Reel =
      known && !renamed
        ? known.reel
        : {
            slug: `drive-${file.id}`,
            title,
            client: title,
            category: known?.reel.category ?? sections.find((s) => s.id === section.id)?.reels[0]?.category ?? section.title,
            description: "",
            driveId: file.id,
            poster: known?.reel.poster ?? `https://drive.google.com/thumbnail?id=${file.id}&sz=w800`,
            tools: known?.reel.tools ?? [],
            orientation: known?.reel.orientation,
            format: known?.reel.format,
          };
    const list = fromDrive.get(section.id) ?? [];
    list.push({ reel, order: known?.order ?? -1 });
    fromDrive.set(section.id, list);
  }

  return result
    .map((s) => ({
      ...s,
      reels: [...(fromDrive.get(s.id) ?? []).sort((a, b) => a.order - b.order).map((r) => r.reel), ...s.reels],
    }))
    .filter((s) => s.reels.length > 0);
}
