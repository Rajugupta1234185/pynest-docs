import { readdir, readFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../content/docs');
const base = process.env.PYNEST_DOCS_URL ?? 'http://127.0.0.1:3100';
const files = [];

async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collect(path);
    else if (path.endsWith('.mdx')) files.push(path);
  }
}

await collect(root);
const routes = new Set(['/']);
for (const file of files) {
  const parts = relative(root, file).replaceAll('\\', '/').replace(/\.mdx$/, '').split('/');
  if (parts.at(-1) === 'index') parts.pop();
  routes.add(parts.length > 0 ? '/docs/' + parts.join('/') : '/docs');
}

const failures = [];
for (const route of routes) {
  try {
    const response = await fetch(new URL(route, base));
    if (!response.ok) failures.push(route + ' returned ' + response.status);
  } catch (error) {
    failures.push(route + ' failed: ' + error.message);
  }
}

const search = await fetch(new URL('/api/search?q=module', base));
if (!search.ok) failures.push('/api/search returned ' + search.status);

if (failures.length > 0) {
  console.error('Built route checks failed:\n' + failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Production server returned 2xx for ' + routes.size + ' pages and the search endpoint.');
}
