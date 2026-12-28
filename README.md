# Yuzheng Dong

Personal academic homepage for Yuzheng Dong, a Ph.D. student at the Institute of Statistics and Big Data, Renmin University of China. The visual structure is inspired by al-folio and is configured for static deployment to GitHub Pages.

Research interests: optimal transport, data subsampling, and time series.

## Life in Photos

1. Save a web-sized copy of each photo intended for public viewing in `public/photos/`. Strip location metadata before committing. Everything in `public/` is published, including unlisted files.
2. In `app/photos.ts`, add one entry per photo in display order. Use a filename, an English description for screen readers, and optionally a caption.

   ```ts
   export const photos: Photo[] = [
     { file: "autumn.webp", alt: "Golden leaves on a campus path", caption: "Beijing, autumn" },
   ];
   ```

3. Run `npm run dev` to preview. The camera illustration appears when the list is empty. With photos added, select a thumbnail to enlarge it and browse with the arrows or swipe.

## GitHub Pages

Push the repository to GitHub and enable **Settings → Pages → Source: GitHub Actions**. The included workflow builds and deploys the static site automatically from the `main` branch.
