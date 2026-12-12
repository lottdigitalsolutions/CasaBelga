import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{webp,png}', { eager: true });

/** Retorna a imagem de src/assets pelo caminho sem extensão (ex.: "galeria/sala-estar"). */
export function asset(key: string): ImageMetadata {
  const m = files[`/src/assets/${key}.webp`] ?? files[`/src/assets/${key}.png`];
  if (!m) throw new Error(`Imagem não encontrada em src/assets: ${key}`);
  return m.default;
}

export interface LightboxPhoto {
  full: string;
  thumb: string;
  w: number;
  h: number;
  label: string;
  sub?: string;
}

/** Gera as versões otimizadas usadas pelo visualizador de fotos (grande + miniatura). */
export async function lightboxPhoto(key: string, label: string, sub = ''): Promise<LightboxPhoto> {
  const src = asset(key);
  const width = Math.min(src.width, 2048);
  const [full, thumb] = await Promise.all([
    getImage({ src, width, format: 'webp', quality: 90 }),
    getImage({ src, width: 200, format: 'webp', quality: 76 }),
  ]);
  return {
    full: full.src,
    thumb: thumb.src,
    w: width,
    h: Math.round((src.height / src.width) * width),
    label,
    ...(sub ? { sub } : {}),
  };
}
