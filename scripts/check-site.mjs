import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import sharp from 'sharp';

const root = 'dist/mazzola-arquitectura/browser';
const logo = readFileSync(join(root, 'arquitecto-mazzola.svg'), 'utf8');
assert(existsSync(join(root, 'marca.svg')));
const pages = readdirSync(root, { recursive: true }).filter(file => /(^|[\\/])index\.html$/.test(file));
const routes = new Set(pages.map(file => '/' + file.replaceAll('\\', '/').replace(/\/?index\.html$/, '')));
const images = new Set();
const editions = new Set();
const host = process.env.SITE_URL || (process.env.CONTEXT === 'production' ? process.env.URL : process.env.DEPLOY_PRIME_URL);
const origin = host && new URL(host).origin;

for (const file of pages) {
  const path = join(root, file);
  const html = readFileSync(path, 'utf8');
  for (const id of ['monograma', 'nombre', 'logo']) {
    assert(logo.includes('id="' + id + '"') && html.includes('/arquitecto-mazzola.svg#' + id),
      file + ' → missing logo element ' + id);
  }
  assert.match(html, /<title>[^<]*Arquitecto Mazzola/, file);
  if (file.replaceAll('\\', '/') === 'nosotros/index.html') {
    assert.match(html, /Carlos Mazzola/, file);
    assert.match(html, /Arquitecto y director del estudio/, file);
    assert.match(html, /Espacios que mejoran la forma de habitar/, file);
    assert.match(html, /src="\/images\/portrait\.jpg"/, file);
    assert.match(html, /inteligencia artificial/, file);
    assert.match(html, /Ver original/, file);
  } else {
    assert.doesNotMatch(html, /Carlos Mazzola/i, file);
  }
  assert.match(html, /<h1[ >]/, file);
  assert.match(html, /<meta name="description" content="[^"]+"/, file);
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
    assert(routes.has(href.split('#')[0]), file + ' → ' + href);
  }
  for (const [tag, src] of html.matchAll(/<img [^>]*\bsrc="([^"]+)"[^>]*>/g)) {
    if (src === '/images/portrait.jpg') {
      assert.deepEqual(readFileSync(join(root,src)), readFileSync(join('public',src)));
      continue;
    }
    const original = tag.match(/data-original="([^"]+)"/)?.[1];
    if (original) {
      assert(original.startsWith('/obras/') && existsSync(join(root,original)), original);
      images.add(original);
    }
    const hero = src.startsWith('/portadas/');
    if (hero || src.startsWith('/recreaciones/')) {
      editions.add(src);
      for (const edge of [hero ? 1280 : 960,1920,3840]) {
        const asset = src.replace('-1920.', '-' + edge + '.');
        const info = await sharp(join(root,asset)).metadata();
        assert.equal(Math.max(info.width,info.height),edge);
        assert(tag.includes(asset + ' ' + info.width + 'w'), file + ' → ' + asset);
        if (hero) assert.equal(info.height,edge * 9 / 16);
      }
      continue;
    }
    assert(src.startsWith('/obras/') && existsSync(join(root, src)), file + ' → ' + src);
    images.add(src);
  }
  if (origin) {
    writeFileSync(path, html.replace('property="og:image" content="/', 'property="og:image" content="' + origin + '/'));
  }
}
const archive = readdirSync(join(root, 'obras'), {recursive:true}).filter(file => file.endsWith('.jpg'));
assert.equal(images.size, archive.length, 'Some archive files are not visible in the site');
assert.equal(editions.size * 3, ['portadas','recreaciones'].reduce((sum, dir) =>
  sum + readdirSync(join(root,dir)).filter(name => name.endsWith('.webp')).length, 0));
console.log('Verified ' + pages.length + ' pages, ' + images.size + ' archive images and ' + editions.size + ' responsive sets.');

// A preview must not advertise a sitemap for a different deployment.
if (origin) {
  const entries = Array.from(routes, route => '  <url><loc>' + origin + route + '</loc></url>');
  writeFileSync(join(root, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries, '</urlset>', ''
  ].join('\n'));
  writeFileSync(join(root, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
}
