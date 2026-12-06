import { Link } from 'react-router';
import { site } from '../config/site';

export const meta = () => [
  { title: `${site.name} · 你的个人漫画库` },
  { name: 'description', content: site.description },
];

export default function Home() {
  return (
    <main
      id="main"
      data-pagefind-body
      className="mx-auto max-w-6xl px-6 pt-16 pb-12 sm:px-10 sm:pt-28"
    >
      <h1 className="max-w-4xl text-5xl leading-tight font-semibold tracking-tight text-balance sm:text-7xl">
        {site.tagline}
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-on-surface-variant sm:text-xl">
        {site.description}
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a className="filled-button" href={site.releases}>
          前往下载
        </a>
        <Link className="outlined-button" to="/docs/getting-started/">
          阅读入门指南
        </Link>
      </div>
    </main>
  );
}
