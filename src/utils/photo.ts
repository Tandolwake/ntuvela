const files = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/img/*.{jpg,webp}",
  { eager: true },
);

/** File name in `src/assets/img`, without its ending. */
export type Photo = string;

const photos = new Map(
  Object.entries(files).map(([path, file]) => [
    path.replace(/^.*\/|\.\w+$/g, ""),
    file.default,
  ]),
);

/** Finds a photo by name, so data files can name photos. A wrong name stops the build. */
export function photo(name: Photo): ImageMetadata {
  const found = photos.get(name);
  if (!found) throw new Error(`No photo named "${name}" in src/assets/img`);
  return found;
}

/** `sizes` for a photo that fills half a row on wide screens and the full width on small ones. */
export const HALF = "(width >= 64rem) 55vw, 100vw";
