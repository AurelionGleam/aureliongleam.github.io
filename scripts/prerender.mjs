import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const serverBundle = path.join(root, '.ssr', 'entry-server.js');
const indexFile = path.join(root, 'dist', 'index.html');

const { render } = await import(pathToFileURL(serverBundle).href);
const appHtml = render();
const placeholder = '<div id="root"></div>';
const html = await fs.readFile(indexFile, 'utf8');

if (!html.includes(placeholder)) {
  throw new Error('Could not find the empty root placeholder in dist/index.html');
}

await fs.writeFile(indexFile, html.replace(placeholder, `<div id="root">${appHtml}</div>`), 'utf8');
await fs.rm(path.join(root, '.ssr'), { recursive: true, force: true });
console.log(`Prerendered ${appHtml.length.toLocaleString()} characters into dist/index.html`);
