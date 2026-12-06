import assert from 'node:assert/strict';
import { mkdir, readFile, readdir, rename } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';
import * as pagefind from 'pagefind';
import { normalizeBase } from './site-base.mjs';

const root = resolve('build/client');
const base = normalizeBase(process.env.SITE_BASE);

async function filesIn(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await filesIn(path)));
    else if (entry.isFile()) files.push(path);
  }
  return files;
}

if (base !== '/') {
  // Router 保留 basename 目录，Pages 则在托管层挂载基址；仅整理生成的 HTML / data。
  const prefixed = resolve(root, base.slice(1));
  const files = (await filesIn(prefixed))
    .filter((file) => /\.(html|data)$/.test(file))
    .sort((a, b) => a.length - b.length);
  for (const file of files) {
    const target = resolve(root, relative(prefixed, file));
    await mkdir(dirname(target), { recursive: true });
    await rename(file, target);
  }
}

let count = 0;
try {
  const result = await pagefind.createIndex();
  assert.deepEqual(result.errors, [], 'Pagefind 初始化失败');
  assert.ok(result.index, 'Pagefind 未返回索引对象');
  for (const file of await filesIn(root)) {
    if (!file.endsWith('.html')) continue;
    const content = await readFile(file, 'utf8');
    if (!content.includes('data-pagefind-body')) continue;
    const path = relative(root, file).split(sep).join('/');
    const url = base + path.replace(/index\.html$/, '');
    const added = await result.index.addHTMLFile({ url, content });
    assert.deepEqual(added.errors, [], `搜索索引失败: ${url}`);
    count += 1;
  }
  assert.ok(count > 0, '没有可索引的内容页面');
  const written = await result.index.writeFiles({
    outputPath: join(root, 'pagefind'),
  });
  assert.deepEqual(written.errors, [], '写入搜索索引失败');
} finally {
  await pagefind.close();
}

console.log(
  `静态产物已整理至 build/client；搜索索引 ${count} 页，URL 基址 ${base}。`,
);
