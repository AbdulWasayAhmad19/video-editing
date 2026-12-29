# December 2026: matched to the CV

- **Experience** section added (`experience-section.tsx`), with all six roles, education, languages and a Download CV button.
  The text is in `portfolio.experience`; the file is `public/Abdul_Wasay_Ahmad_CV.pdf`. Replace both when the CV changes.
- **Tools** now list only what is on the CV, including Google Flow and Higgsfield.
- **Client Projects** reads its reels from the public Drive folder set in `portfolio.drive`, at most every 5 minutes
  (`src/lib/drive.ts`). New files, new folders, renames and deletions appear without a redeploy.
  A reel keeps its written title and text in `portfolio.ts` until its file is renamed in Drive.
- Reels whose cover was almost black now use a brighter frame (`public/reels/covers/`). The video players no longer
  depend on the scroll fade-in to become visible.
- Drive reels play in the site's own player through `/api/reel/[id]`, which works in Safari. Files over 100 MB, or in a
  format the browser can't play, fall back to Google's player.
- Every reel has a light silent clip in `public/clips` that plays by itself on scroll; pressing play starts the full video
  with sound. Clips are listed in `src/data/clips.ts`. A new Drive video without a clip previews from the full file.
- Section order: talking head, documentaries, food speed ramps, ads, then the rest. To change it, move the blocks in
  `portfolio.reelSections`. New Drive folders are added at the end.
- About text, services quote, footer and SEO description rewritten. WhatsApp button turned on.

---

# Video-editor portfolio — what changed

## Sections (in order)
1. **Hero** — same layout/animation as before. Copy now reads "Hello! I'm ABDUL WASAY" / "Reels & VIDEO EDITOR".
   Nav: About · Client Projects · Tools · Contact. "Resume" is now "Watch Reels" and scrolls to the reels.
2. **About** (`story-section.tsx`) — video-editor intro + 3 principles, all from `src/data/portfolio.ts`.
3. **Tools I Use** (`skills-marquee.tsx`, `skills-bento.tsx`) — CapCut, VN, InShot, Alight Motion, Premiere Pro,
   After Effects, DaVinci Resolve, Filmora, Photoshop, Lightroom, Canva + platforms. Edit the list in `portfolio.skills`.
4. **Client Projects** (`client-projects-section.tsx`) — ONE reel at a time in a 9:16 phone-style player.
   Play button plays the video inline (no new tab). Prev/next arrows, keyboard ← →, "Up next" thumbnails, mute + progress bar.
   Videos live in `public/reels/*.mp4` with poster frames `public/reels/*.jpg`. Add/edit reels in `portfolio.reels`.
5. **Services** (`services-flashcards.tsx`) — Promo Reels · Short-Form Editing · Motion Text & Branding (from `portfolio.services`).
6. **Contact / Footer** — "Let's create your reel", Get in touch (email) + WhatsApp button, Instagram/TikTok/YouTube/LinkedIn tiles.

## Removed
Education, Experience (Siemens), Stats, Testimonials, Timeline, PhysicsSkills, ProjectCard, all dev project images, CV PDF.

## TODO for you (in `src/data/portfolio.ts`)
- `header.whatsapp` — your number as digits only (e.g. `923001234567`). Leave empty to hide the WhatsApp button.
- `header.links` — real TikTok / YouTube URLs (placeholders are `@wasayeditz`), or delete ones you don't use.
- Check reel titles/descriptions (names were read from the footage: Murshid Fast Food, Alkhair Food Planet,
  Abdullah Electronics, Zamzam Departmental Store).

## Run
```
npm install
npm run dev
```
Type-check (`tsc --noEmit`) and ESLint pass. `next build` needs internet for the Onest Google Font.
