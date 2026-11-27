// Render the vector masters. Sharp is installed by Next.js for image handling.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
const root = path.resolve(import.meta.dirname, '..');
async function main() {
  const mark = fs.readFileSync(path.join(root, 'public/favicon.svg'));
  await sharp(mark).resize(512, 512).png().toFile(path.join(root, 'public/icon.png'));
  await sharp(mark).resize(180, 180).png().toFile(path.join(root, 'public/apple-touch-icon.png'));
  await sharp(mark).resize(32, 32).png().toFile(path.join(root, 'public/favicon-32.png'));
  await sharp(path.join(root, 'public/brand/social-preview.svg')).jpeg({quality: 94}).toFile(path.join(root, 'public/og-image.jpg'));
}
main().catch(error => { console.error(error); process.exit(1); });
