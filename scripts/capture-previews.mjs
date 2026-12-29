// Refresh the three portfolio preview images from the rendered homepage.
// Optional tool: it needs Playwright with Chromium, which the build and check do not.
//
//   python3 -m http.server 4177 --directory docs
//   node scripts/capture-previews.mjs            (or pass another address)
//
// It captures the whole page first and then crops to the end of the project
// grid, so the last row of cards is never cut off by the window height.
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const media = resolve(dirname(fileURLToPath(import.meta.url)), '../docs/media');
const address = process.argv[2] || 'http://localhost:4177';

const browser = await chromium.launch();

async function open(width, height, theme) {
  const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme });
  const page = await context.newPage();
  await page.goto(address + '/', { waitUntil: 'networkidle' });
  // Lazy images below the fold must be loaded before a full-page capture.
  const broken = await page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await new Promise(done => setTimeout(done, 50));
    await Promise.all([...document.images].map(image => image.decode().catch(() => {})));
    await document.fonts.ready;
    return [...document.images].filter(image => !image.naturalWidth).map(image => image.src);
  });
  if (broken.length) throw new Error('Images did not load: ' + broken.join(', '));
  return { context, page };
}

for (const theme of ['light', 'dark']) {
  const { context, page } = await open(1200, 900, theme);
  const { cards, bottom } = await page.evaluate(() => {
    const all = [...document.querySelectorAll('.project-card')];
    return { cards: all.length, bottom: Math.ceil(Math.max(...all.map(card => card.getBoundingClientRect().bottom + scrollY))) + 56 };
  });
  const whole = await page.screenshot({ fullPage: true });
  // Chromium encodes WebP from a canvas, so no image library is needed.
  const webp = await page.evaluate(async ({ source, height }) => {
    const image = new Image();
    image.src = source;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = height;
    canvas.getContext('2d').drawImage(image, 0, 0);
    return canvas.toDataURL('image/webp', 0.86);
  }, { source: 'data:image/png;base64,' + whole.toString('base64'), height: bottom });
  await writeFile(resolve(media, `portfolio-${theme}.webp`), Buffer.from(webp.split(',')[1], 'base64'));
  console.log(`portfolio-${theme}.webp: 1200 x ${bottom}, ${cards} project cards. Look at the last row before publishing.`);
  await context.close();
}

// Link-preview image: the top of the light homepage.
const { context, page } = await open(1440, 1000, 'light');
await page.screenshot({ path: resolve(media, 'portfolio.png') });
console.log('portfolio.png: 1440 x 1000.');
await context.close();
await browser.close();
