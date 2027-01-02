import { readdir, readFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../content/docs');
const files = [];

async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collect(path);
    else files.push(path);
  }
}

await collect(root);
const pages = new Set(['/docs']);
for (const file of files.filter((path) => path.endsWith('.mdx'))) {
  const parts = relative(root, file).replaceAll('\\', '/').replace(/\.mdx$/, '').split('/');
  if (parts.at(-1) === 'index') parts.pop();
  if (parts.length > 0) pages.add('/docs/' + parts.join('/'));
}

const failures = [];
for (const file of files.filter((path) => path.endsWith('.mdx') || path.endsWith('meta.json'))) {
  const text = await readFile(file, 'utf8');
  const refs = [...text.matchAll(/\/docs(?:\/[A-Za-z0-9_-]+)+(?:#[A-Za-z0-9_-]+)?/g)].map((match) => match[0].split('#')[0]);
  for (const ref of refs) {
    if (!pages.has(ref)) failures.push(relative(root, file) + ' -> ' + ref);
  }

  if (!file.endsWith('meta.json')) continue;
  let metadata;
  try {
    metadata = JSON.parse(text);
  } catch (error) {
    failures.push(relative(root, file) + ' has invalid JSON: ' + error.message);
    continue;
  }
  const parent = dirname(file);
  for (const item of metadata.pages ?? []) {
    if (item === '...') continue;
    const linked = item.match(/\]\((\/docs[^)]+)\)/)?.[1];
    if (linked && !pages.has(linked.split('#')[0])) {
      failures.push(relative(root, file) + ' -> ' + linked);
      continue;
    }
    if (linked || item.startsWith('[')) continue;
    const target = resolve(parent, item);
    const valid = files.some((path) => path === target + '.mdx' || path === join(target, 'index.mdx') || path === target + '/meta.json');
    if (!valid) failures.push(relative(root, file) + ' -> missing page entry ' + item);
  }
}

if (failures.length > 0) {
  console.error('Broken documentation references:\n' + failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Checked ' + pages.size + ' documentation routes and all internal references.');
}
