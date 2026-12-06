import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeBase } from './site-base.mjs';

test('接受根路径与 GitHub Pages 仓库子路径', () => {
  assert.equal(normalizeBase(), '/');
  assert.equal(normalizeBase('/hlib_website/'), '/hlib_website/');
});

test('拒绝外部 URL、路径穿越和不一致的斜线', () => {
  for (const value of [
    'https://example.com/',
    '../',
    '/repo',
    '//',
    '/a/../',
  ]) {
    assert.throws(() => normalizeBase(value));
  }
});
