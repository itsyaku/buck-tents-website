import type { ImageMetadata } from 'astro';

const mods = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });

/** Look up a photo in src/assets/photos by file name. Fails the build loudly if it is missing. */
export function photo(name: string): ImageMetadata {
  const m = mods[`../assets/photos/${name}`];
  if (!m) throw new Error(`Missing photo: src/assets/photos/${name}`);
  return m.default;
}

export const rand = (n: number) => new Intl.NumberFormat('en-ZA', { maximumFractionDigits: 0 }).format(n).replace(/,/g, ' ');
