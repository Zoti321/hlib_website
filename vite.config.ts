import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { defineConfig } from 'vite';
import { normalizeBase } from './scripts/site-base.mjs';

export default defineConfig({
  base: normalizeBase(process.env.SITE_BASE),
  plugins: [
    mdx({ remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] }),
    tailwindcss(),
    reactRouter(),
  ],
});
