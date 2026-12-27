import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('public', 'dist', { recursive: true });

const page = readFileSync('src/index.html', 'utf8').replace(
  /<!-- include:([\w-]+) -->/g,
  (_, name) => readFileSync(`src/sections/${name}.html`, 'utf8').trimEnd()
);
writeFileSync('dist/index.html', page);
