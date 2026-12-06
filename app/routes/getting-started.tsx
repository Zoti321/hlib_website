import GettingStarted from '../content/docs/zh-CN/getting-started.mdx';

export const meta = () => [
  { title: '开始使用 · HLib' },
  {
    name: 'description',
    content: '从官方发行页获取 HLib，了解本地漫画库与 WebDAV 的入门方式。',
  },
];

export default function GettingStartedPage() {
  return (
    <main
      id="main"
      data-pagefind-body
      className="prose mx-auto max-w-3xl px-6 pt-12 sm:pt-20"
    >
      <GettingStarted />
    </main>
  );
}
