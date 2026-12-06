import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { normalizeBase } from './site-base.mjs';

const base = normalizeBase(process.env.SITE_BASE);
const output = resolve('build/client');
const pages = [
  ['index.html', '你的漫画，自成一库。'],
  ['docs/getting-started/index.html', '开始使用 HLib'],
];

for (const [file, heading] of pages) {
  const html = await readFile(resolve(output, file), 'utf8');
  assert.ok(html.includes('lang="zh-CN"'), `${file} 缺少中文语言标记`);
  assert.ok(html.includes(heading), `${file} 缺少预渲染正文`);
  assert.ok(html.includes(`href="${base}docs/getting-started/"`));

  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!url.includes('/assets/')) continue;
    assert.ok(
      url.startsWith(`${base}assets/`),
      `${file} 资源基址不一致: ${url}`,
    );
    await access(resolve(output, url.slice(base.length)));
  }
}

await access(resolve(output, 'pagefind/pagefind.js'));
await access(resolve(output, '.nojekyll'));
console.log(
  `静态产物验证通过：${pages.length} 个中文页面，基址 ${base}，含搜索索引。`,
);
