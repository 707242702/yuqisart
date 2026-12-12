import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { PAGE_PATHS } from '../src/routes';

const output = new URL('../dist/', import.meta.url);
const index = new URL('index.html', output);

await copyFile(index, new URL('404.html', output));
for (const route of Object.values(PAGE_PATHS)) {
  if (route === '/') continue;
  const folder = new URL(route.slice(1) + '/', output);
  await mkdir(folder, { recursive: true });
  await copyFile(index, new URL('index.html', folder));
  console.log('GitHub Pages entry:', join(route, 'index.html'));
}
