export type Photo = {
  file: string;
  alt: string;
  caption?: string;
};

// Store web-ready images in public/photos/. List only photos intended for publication.
// Example: { file: "autumn.webp", alt: "Golden leaves on a campus path", caption: "Beijing, autumn" },
export const photos: Photo[] = [];
