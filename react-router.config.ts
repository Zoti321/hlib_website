import type { Config } from '@react-router/dev/config';
import { normalizeBase } from './scripts/site-base.mjs';

export default {
  ssr: false,
  basename: normalizeBase(process.env.SITE_BASE),
  prerender: true,
} satisfies Config;
