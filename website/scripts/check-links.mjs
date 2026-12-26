import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const base = (process.env.SITE_BASE || '/').replace(/\/$/, '');
const files = fs.readdirSync(root, { recursive: true }).filter(f => f.endsWith('.html'));
const failures = [];
let count = 0;
for (const file of files) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  if (!/<html[^>]*lang=/.test(html)) failures.push(file + ': missing document language');
  for (const img of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(img[0])) failures.push(file + ': image missing alt');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1].replace(/&amp;/g,'&');
    if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(url)) continue;
    const [pathname, fragment] = url.split('#');
    const page = pathname ? pathname.startsWith('/') ? pathname.slice(base.length).replace(/^\//, '') : path.join(path.dirname(file), pathname) : file;
    let target = path.resolve(root, page);
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
    if (!target.startsWith(root + path.sep) || !fs.existsSync(target)) failures.push(file + ': ' + url + ' not found');
    else if (fragment && target.endsWith('.html') && !fs.readFileSync(target, 'utf8').includes('id="' + fragment + '"')) failures.push(file + ': missing anchor ' + url);
    count++;
  }
}
if (!files.length || failures.length) { console.error(failures.join('\n') || 'No HTML pages'); process.exit(1); }
console.log('Checked ' + files.length + ' HTML pages and ' + count + ' local links/assets successfully.');
