import type { ReactNode } from 'react';
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';
import type { Route } from './+types/root';
import markUrl from '../assets/brand/hlib-mark.svg';
import { ThemeMenu } from './components/theme-menu';
import { site } from './config/site';
import './styles/app.css';

const themeScript = `try{var t=localStorage.getItem('hlib-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch{document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}`;

export const links: Route.LinksFunction = () => [
  { rel: 'icon', type: 'image/svg+xml', href: markUrl },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.locale} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="root">{children}</div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        跳至正文
      </a>
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-10">
        <Link to="/" aria-label="HLib 首页" className="flex items-center gap-3">
          <img src={markUrl} alt="" width={40} height={40} />
          <span className="text-xl font-semibold tracking-tight">HLib</span>
        </Link>
        <nav aria-label="主导航" className="flex items-center gap-1 sm:gap-3">
          <Link to="/docs/getting-started/" className="text-button">
            文档
          </Link>
          <a href={site.repository} className="text-button">
            GitHub
          </a>
          <ThemeMenu />
        </nav>
      </header>
      <Outlet />
      <footer className="mx-auto mt-20 max-w-6xl border-t border-outline-variant px-6 py-8 text-sm text-on-surface-variant sm:px-10">
        HLib · 你的个人漫画库
      </footer>
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-4xl font-semibold">
        {notFound ? '没有找到这个页面' : '页面暂时无法显示'}
      </h1>
      <p className="mt-5 text-on-surface-variant">
        {notFound ? '链接可能已更新，请从首页继续。' : '请刷新页面后重试。'}
      </p>
      <Link to="/" className="filled-button mt-8">
        返回首页
      </Link>
    </main>
  );
}
