import sharp from 'sharp';
import path from 'node:path';

const srcDir = '/tmp/paper-teasers';
const outDir = path.resolve('public/images/papers');

async function run() {
  // 1. Look-Before-Move: crop right 64% (the illuminated 3D cutaway house & camera trajectory)
  const lbmMeta = await sharp(path.join(srcDir, 'look-before-move.png')).metadata();
  const lbmLeft = Math.round((lbmMeta.width ?? 1024) * 0.34);
  const lbmWidth = (lbmMeta.width ?? 1024) - lbmLeft;
  await sharp(path.join(srcDir, 'look-before-move.png'))
    .extract({ left: lbmLeft, top: 0, width: lbmWidth, height: lbmMeta.height ?? 512 })
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile(path.join(outDir, 'look-before-move.webp'));

  // 2. StoryBlender: crisp diagram resize
  await sharp(path.join(srcDir, 'storyblender.webp'))
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(path.join(outDir, 'storyblender.webp'));

  // 3. Tri-Ergon: crisp architecture diagram
  await sharp(path.join(srcDir, 'tri-ergon.png'))
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(path.join(outDir, 'tri-ergon.webp'));

  // 4. MP-HOI: model diagram
  await sharp(path.join(srcDir, 'mp-hoi-model.png'))
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(path.join(outDir, 'mp-hoi.webp'));

  // 5. FreeMan: trim 10px black edge bars on left/right
  const fmMeta = await sharp(path.join(srcDir, 'freeman-yt.jpg')).metadata();
  const fmW = fmMeta.width ?? 1280;
  const fmH = fmMeta.height ?? 720;
  await sharp(path.join(srcDir, 'freeman-yt.jpg'))
    .extract({ left: 12, top: 4, width: fmW - 24, height: fmH - 8 })
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile(path.join(outDir, 'freeman.webp'));

  // 6. Dance with You: partner dancer figure
  await sharp(path.join(srcDir, 'dance-with-you.png'))
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(path.join(outDir, 'dance-with-you.webp'));

  console.log('Processed all 6 publication teaser images to WebP!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
