import sharp from 'sharp';
await sharp('assets/og-cover.svg', { density: 144 })
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toFile('dist/assets/og-cover.png');
console.log('og-cover.png written');
