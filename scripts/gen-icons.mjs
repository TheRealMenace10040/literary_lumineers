import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

mkdirSync('public', { recursive: true });

const svg = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="96" fill="#4a2f23"/>
  <rect x="40" y="40" width="432" height="432" rx="64" fill="#6b4530"/>
  <g transform="translate(96,150)">
    <path d="M0 0 L160 -18 L160 210 L0 232 Z" fill="#e8d5b5"/>
    <path d="M320 0 L160 -18 L160 210 L320 232 Z" fill="#f4e6cc"/>
    <path d="M0 0 L160 -18 L320 0 L160 20 Z" fill="#c9a876"/>
    <line x1="160" y1="-18" x2="160" y2="210" stroke="#4a2f23" stroke-width="4"/>
    <path d="M20 30 L140 18" stroke="#4a2f23" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
    <path d="M20 60 L140 48" stroke="#4a2f23" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
    <path d="M180 18 L300 30" stroke="#4a2f23" stroke-width="4" stroke-linecap="round" opacity="0.3"/>
    <path d="M180 48 L300 60" stroke="#4a2f23" stroke-width="4" stroke-linecap="round" opacity="0.3"/>
  </g>
  <circle cx="256" cy="108" r="14" fill="#c99b3c"/>
</svg>
`;

const sizes = [180, 192, 512];
for (const size of sizes) {
  await sharp(Buffer.from(svg))
    .resize(size, size)
    .png()
    .toFile(`public/icon-${size}.png`);
  console.log(`wrote public/icon-${size}.png`);
}
