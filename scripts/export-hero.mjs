// Format the three approved AI reconstructions for responsive web delivery.
// Keep the full PNGs outside the public directory and keep the archive intact.
import sharp from 'sharp';
for (const slug of ['las-farolas','nueva-andalucia','elviria']) {
  for (const width of [1280,1920,3840]) {
    const file = 'public/portadas/' + slug + '-' + width + '.webp';
    const result = await sharp('tmp/portadas/' + slug + '.png')
      .resize(width, width * 9 / 16, { kernel: 'lanczos3' })
      .webp({quality: 91, effort: 5, smartSubsample:true}).toFile(file);
    console.log(file, result.width, result.height, result.size);
  }
}
