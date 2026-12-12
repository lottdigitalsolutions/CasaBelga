// Gera favicons, ícones do manifesto e a imagem de compartilhamento (Open Graph).
// Uso: node scripts/gerar-icones.mjs   (só precisa rodar de novo se a marca mudar)
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const GREEN = '#2E4A36';
const GOLD = '#C98B45';

// Silhueta do canário (mesma do canário animado do site).
const proto = readFileSync('prototipo/Casa Belga - Site.dc.html', 'utf8');
const birdPath = proto.match(/<path fill="#C98B45" fill-rule="evenodd" d="([^"]+)"/)[1];

const iconSvg = (size, pad = 0.14, radius = 0.22) => {
  const inner = size * (1 - pad * 2);
  const scale = inner / 520;
  const h = 400 * scale;
  const tx = size * pad;
  const ty = (size - h) / 2 + size * 0.02;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
      `<rect width="${size}" height="${size}" rx="${size * radius}" fill="${GREEN}"/>` +
      `<g transform="translate(${tx} ${ty}) scale(${scale})"><path fill="${GOLD}" fill-rule="evenodd" d="${birdPath}"/></g></svg>`,
  );
};

// favicon.svg (vetorial, nítido em qualquer tela)
writeFileSync('public/favicon.svg', iconSvg(64).toString());

const png = (size, opts) => sharp(iconSvg(size, opts?.pad, opts?.radius)).png({ compressionLevel: 9 }).toBuffer();

writeFileSync('public/apple-touch-icon.png', await png(180, { pad: 0.16, radius: 0 }));
writeFileSync('public/icon-192.png', await png(192));
writeFileSync('public/icon-512.png', await png(512));
writeFileSync('public/icon-maskable-512.png', await png(512, { pad: 0.24, radius: 0 }));

// favicon.ico com PNG 32x32 embutido (formato aceito por todos os navegadores)
const ico32 = await png(32, { pad: 0.08, radius: 0.18 });
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0);
entry.writeUInt8(32, 1);
entry.writeUInt8(0, 2);
entry.writeUInt8(0, 3);
entry.writeUInt16LE(1, 4);
entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(ico32.length, 8);
entry.writeUInt32LE(22, 12);
writeFileSync('public/favicon.ico', Buffer.concat([header, entry, ico32]));

// Imagem de compartilhamento 1200x630 (WhatsApp, Facebook, Google Discover…)
await sharp('src/assets/hero-casa.webp')
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('src/assets/og-casabelga.jpg');

console.log('Ícones e imagem OG gerados.');
