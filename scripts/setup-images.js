/**
 * Thermo-Mool Image Setup Script
 * Run once: node scripts/setup-images.js
 * Copies and polishes raw WhatsApp product photos into public/images/
 */

const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const SRC = path.join(__dirname, '..', '..', 'thermo-mool_Brochure');
const DEST = path.join(__dirname, '..', 'public', 'images');

if (!fs.existsSync(DEST)) fs.mkdirSync(DEST, { recursive: true });

const images = [
  { src: 'WhatsApp Image 2026-02-24 at 19.28.26.jpeg',   out: 'product-1.jpg', label: 'Mycelium Block (Top View)' },
  { src: 'WhatsApp Image 2026-02-24 at 19.28.27.jpeg',   out: 'product-2.jpg', label: 'Raw Husk Block' },
  { src: 'WhatsApp Image 2026-02-24 at 19.28.27 (1).jpeg', out: 'product-3.jpg', label: 'Prototype Block' },
  { src: 'WhatsApp Image 2026-02-24 at 19.28.28.jpeg',   out: 'product-4.jpg', label: 'Husk Slab' },
  { src: 'WhatsApp Image 2026-02-24 at 19.28.28 (1).jpeg', out: 'product-5.jpg', label: 'Mycelium Bound Block' },
  { src: 'WhatsApp Image 2026-02-24 at 19.28.28 (2).jpeg', out: 'product-6.jpg', label: 'Final Prototype' },
];

async function processImage({ src, out }) {
  const srcPath = path.join(SRC, src);
  const destPath = path.join(DEST, out);

  try {
    await sharp(srcPath)
      .rotate()                          // auto-orient from EXIF
      .resize(900, 900, {
        fit: 'cover',
        position: 'centre',
      })
      .modulate({
        brightness: 1.18,               // lift exposure
        saturation: 1.3,                // boost natural warmth
        hue: 0,
      })
      .linear(1.15, -15)               // increase contrast
      .sharpen({ sigma: 1.4, m1: 0.5, m2: 3 })  // sharpen details
      .jpeg({ quality: 90, mozjpeg: true })
      .toFile(destPath);

    console.log(`✅  ${out}`);
  } catch (e) {
    console.error(`❌  ${src}:`, e.message);
  }
}

(async () => {
  console.log('📸  Processing Thermo-Mool product images...\n');
  for (const img of images) await processImage(img);
  console.log('\n✨  Done! Images saved to public/images/');
})();
