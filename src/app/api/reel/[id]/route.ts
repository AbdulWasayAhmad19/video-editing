import { portfolio } from "@/data/portfolio";
import { getDriveSections } from "@/lib/drive";

/**
 * Streams one reel from Google Drive, so the site's own <video> player can show it.
 * Drive refuses direct playback on other sites, and its embedded player is slow and
 * needs a second click in Safari.
 *
 * Passes byte ranges through: Safari won't play a video without them.
 */
export const maxDuration = 60;

/** Bigger files use Drive's player, to protect the monthly data allowance on Vercel. */
const MAX_BYTES = 100_000_000;

const fail = (status: number, message: string) =>
  Response.json({ error: { code: "reel_unavailable", message } }, { status, headers: { "cache-control": "no-store" } });

/** Only reels shown on the site can be streamed, so this can't be used to fetch other files. */
const isOnSite = async (id: string) => {
  const sections = await getDriveSections(portfolio.reelSections, portfolio.drive).catch(() => portfolio.reelSections);
  return sections.some((s) => s.reels.some((r) => r.driveId === id));
};

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!(await isOnSite(id))) return fail(404, "Unknown reel.");

  const range = request.headers.get("range");
  if (range && !/^bytes=(\d+-\d*|-\d+)$/.test(range)) return fail(416, "Unsupported range.");

  let upstream: Response;
  try {
    upstream = await fetch(`https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`, {
      headers: { range: range ?? "bytes=0-" },
      cache: "no-store",
      signal: request.signal,
    });
  } catch {
    return fail(502, "Google Drive could not be reached.");
  }

  const contentRange = upstream.headers.get("content-range");
  const total = Number(contentRange?.split("/")[1]);
  const isVideo = upstream.headers.get("content-type")?.startsWith("video/");
  if (upstream.status !== 206 || !isVideo || !contentRange || !total || total > MAX_BYTES) {
    await upstream.body?.cancel();
    if (upstream.status === 416) return fail(416, "Range not satisfiable.");
    return total > MAX_BYTES ? fail(413, "This video is too large to stream.") : fail(502, "Google Drive did not return a video.");
  }

  const headers = new Headers({
    "content-type": "video/mp4",
    "accept-ranges": "bytes",
    "content-length": upstream.headers.get("content-length") ?? String(total),
    "cache-control": "public, max-age=86400",
  });
  if (range) headers.set("content-range", contentRange);
  return new Response(upstream.body, { status: range ? 206 : 200, headers });
}
