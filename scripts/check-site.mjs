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
const publicOrigin = 'https://arquitectomazzola.net';
const directory = route => route === '/' ? route : route + '/';
const titles = new Set();
const descriptions = new Set();

for (const file of pages) {
  const path = join(root, file);
  const html = readFileSync(path, 'utf8');
  if (process.env.CONTEXT === 'production' || origin === publicOrigin) {
    assert.doesNotMatch(html, /data-legal-draft|Borrador en revisión|Falta (?:incorporar|confirmar|verificar|validar)|El criterio propuesto/i,
      file + ' → Hay notas internas en la página pública (REVISION-LEGAL.md).');
  }
  for (const id of ['monograma', 'nombre', 'logo']) {
    assert(logo.includes('id="' + id + '"') && html.includes('/arquitecto-mazzola.svg#' + id),
      file + ' → missing logo element ' + id);
  }
  assert.match(html, /<title>[^<]*Arquitecto Mazzola/, file);
  const footer = html.match(/<footer\b[^>]*>.*?<\/footer>/s)?.[0] ?? '';
  assert.match(footer, /Carlos Mazzola/, file);
  for (const link of ['/aviso-legal','/privacidad','/cookies','/nosotros#imagenes']) {
    assert(footer.includes('href="' + link + '"'), file + ' footer → ' + link);
  }
  if (file.replaceAll('\\', '/') === 'nosotros/index.html') {
    assert.match(html, /id="imagenes"/, file);
    assert.match(html, /Carlos Mazzola/, file);
    assert.match(html, /Arquitecto y director del estudio/, file);
    assert.match(html, /Espacios que mejoran la forma de habitar/, file);
    assert.match(html, /src="\/images\/portrait\.jpg"/, file);
    assert.match(html, /inteligencia artificial/, file);
    assert.match(html, /Ver original/, file);
  } else {
    assert.doesNotMatch(html.replace(footer, ''), /Carlos Mazzola/i, file);
  }
  const route = '/' + file.replaceAll('\\', '/').replace(/\/?index\.html$/, '');
  const canonical = publicOrigin + directory(route);
  assert(html.includes('rel="canonical" href="' + canonical + '"'), file + ' canonical');
  assert(html.includes('property="og:url" content="' + canonical + '"'), file + ' og:url');
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, file);
  titles.add(html.match(/<title>([^<]+)<\/title>/)[1]);
  descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)[1]);
  assert(html.includes('href="' + route + '#contenido"'), file + ' skip link');
  for (const contact of ['tel:+34676023209','mailto:arquitectomazzola@gmail.com','https://wa.me/34676023209']) {
    assert(html.includes('href="' + contact + '"'), file + ' → ' + contact);
  }
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
    assert(routes.has(href.split('#')[0]), file + ' → ' + href);
  }
  for (const [tag, src] of html.matchAll(/<img [^>]*\bsrc="([^"]+)"[^>]*>/g)) {
    assert.match(tag, /\balt="[^"]+"/, file);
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
    const output = html.replace('property="og:image" content="/', 'property="og:image" content="' + origin + '/');
    if (origin === publicOrigin) assert.doesNotMatch(output, /https?:\/\/(localhost|127\.0\.0\.1|[^/"]+\.netlify\.app)/, file);
    writeFileSync(path, output);
  }
}
const archive = readdirSync(join(root, 'obras'), {recursive:true}).filter(file => file.endsWith('.jpg'));
assert.equal(titles.size, pages.length, 'Duplicate page titles');
assert.equal(descriptions.size, pages.length, 'Duplicate page descriptions');
assert.equal(images.size, archive.length, 'Some archive files are not visible in the site');
assert.equal(editions.size * 3, ['portadas','recreaciones'].reduce((sum, dir) =>
  sum + readdirSync(join(root,dir)).filter(name => name.endsWith('.webp')).length, 0));
console.log('Verified ' + pages.length + ' pages, ' + images.size + ' archive images and ' + editions.size + ' responsive sets.');

// A preview must not advertise a sitemap for a different deployment.
if (origin) {
  const entries = Array.from(routes, route => '  <url><loc>' + origin + directory(route) + '</loc></url>');
  writeFileSync(join(root, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries, '</urlset>', ''
  ].join('\n'));
  writeFileSync(join(root, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
}
