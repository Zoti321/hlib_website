export function normalizeBase(value = '/') {
  if (!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(value)) {
    throw new Error('SITE_BASE 必须为 / 或 /repository/ 形式的路径。');
  }

  return value;
}
