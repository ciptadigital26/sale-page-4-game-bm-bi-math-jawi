// Satukan .single-build/ menjadi satu fail: docs/index.html
import fs from 'node:fs';
import path from 'node:path';

const dir = '.single-build';
let html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const b64 = (file, mime) => `data:${mime};base64,${fs.readFileSync(path.join(dir, file)).toString('base64')}`;

// Gambar testimoni (dirujuk sebagai 'testimoni/xx.jpg' dalam kod)
const images = {};
if (fs.existsSync(path.join(dir, 'testimoni'))) {
  for (const f of fs.readdirSync(path.join(dir, 'testimoni'))) images[`testimoni/${f}`] = b64(`testimoni/${f}`, 'image/jpeg');
}
const fixImages = (code) => Object.entries(images).reduce((c, [k, v]) => c.split(`"${k}"`).join(`"${v}"`).split(`'${k}'`).join(`'${v}'`), code);

html = html.replace(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/, (_, f) => {
  const js = fixImages(fs.readFileSync(path.join(dir, f), 'utf8')).replace(/<\/script/gi, '<\\/script');
  return `<script type="module">${js}</script>`;
});
html = html.replace(/<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/, (_, f) => `<style>${fs.readFileSync(path.join(dir, f), 'utf8')}</style>`);
html = html.replace(/href="\.\/favicon\.svg"/g, () => `href="${b64('favicon.svg', 'image/svg+xml')}"`);

// Skrip modul mesti dijalankan selepas #root wujud
const m = html.match(/<script type="module">[\s\S]*?<\/script>/);
html = html.replace(m[0], () => '').replace('</body>', () => `${m[0]}\n</body>`);

fs.mkdirSync('docs', { recursive: true });
fs.writeFileSync('docs/index.html', html);
fs.writeFileSync('docs/.nojekyll', '');
console.log(`docs/index.html (${(html.length / 1024).toFixed(0)} KB), gambar disatukan: ${Object.keys(images).length}`);
