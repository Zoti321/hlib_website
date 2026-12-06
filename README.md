# HLib 官网与文档站

HLib（Hentai Library）的产品官网与中文使用文档。面向个人漫画库用户，采用中性灰色与 Material Design 3 视觉风格。

当前是可运行的工程骨架，包含首页、中文 MDX 入门页与 Base UI 主题菜单。完整产品页面、文档导航和搜索界面后续逐步实现。

## 本地开发

使用 Node.js 22.13+（22.x）或 24.x，以及 **pnpm 10.34.9**。`packageManager` 与 `pnpm-lock.yaml` 是包管理器和依赖版本的依据。

如果通过 Corepack 管理 pnpm，可先执行 `corepack prepare pnpm@10.34.9 --activate`。本项目固定 pnpm 10，兼容当前 Corepack；不要求更改系统 Node 或安装全局项目依赖。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

开发服务地址以终端输出为准，默认仅监听本机。

## 常用命令

- `pnpm dev`：启动 Vite / React Router 开发服务器。
- `pnpm build`：预渲染页面、生成 Pagefind 索引，并检查静态产物。
- `pnpm preview`：在本机 4173 端口预览静态产物，未知路径返回 404。
- `pnpm typecheck`：生成路由类型并执行 TypeScript 检查。
- `pnpm lint`：执行 ESLint 检查。
- `pnpm format` / `pnpm format:check`：格式化 / 检查工程文件；保留已有品牌与规划文件的格式。
- `pnpm test`：检查部署基址校验逻辑。
- `pnpm check`：依次执行格式、代码、类型、测试和完整构建检查。

## 技术栈

- React + TypeScript。
- Vite + React Router Framework Mode，`ssr: false` 与静态预渲染。
- Tailwind CSS 官方 Vite 插件，复用 `assets/design-tokens.css` 的中性灰主题。
- Base UI：无头交互，当前已接入亮色 / 暗色 / 跟随系统主题菜单。
- MDX + remark-gfm + rehype-slug：中文内容与标题锚点。
- Pagefind：构建后生成中文搜索索引；搜索界面尚未实现。
- ESLint + Prettier + Node 内置测试。

React Router 固定 7.18.7，以兼容本地 Node 22.19；Vite 固定 8.4.1。具体已安装版本见 `package.json`，不依赖浮动 `latest` 构建。当前 React Router 7 / Vite 8 组合存在不阻断构建的 envFile 弃用与 v8 future flag 提示，升级框架时需重新验证。

## 目录

```text
app/
  components/                Base UI 与站点组件
  config/site.ts             品牌、简介和应用外链
  content/docs/zh-CN/         中文 MDX 内容
  routes/                    页面模块
  root.tsx                   HTML 外壳与站点公共布局
  routes.ts                  React Router 路由配置
  styles/app.css             Tailwind 与语义主题映射
assets/                      已有品牌素材与设计变量
planning/                    产品、品牌、源码研究与架构决策
scripts/                     静态预览、部署基址与构建检查
public/                      原样复制的静态文件
.github/workflows/checks.yml 格式、类型、构建与仓库子路径 CI
```

路由使用 `app/routes.ts`，不同时维护 `src/pages`。目前只有静态路由，因此可以使用 `prerender: true`；后续增加动态文档路由时，需要由内容清单枚举所有实际 URL。

## GitHub Pages 与自有域名

输出目录统一为 **`build/client/`**，仅需要静态托管。构建脚本会整理 React Router 在子路径模式下生成的 HTML / data，并为搜索结果写入正确基址；`build/server/` 不用于部署。

独立域名或用户根站使用默认基址 `/`。仓库项目站需要在构建时设置实际仓库基址；例如 PowerShell：

```powershell
$env:SITE_BASE = '/hlib_website/'
pnpm build
pnpm preview
```

切回根路径：

```powershell
$env:SITE_BASE = '/'
pnpm build
```

`SITE_BASE` 同时控制 Vite 资源基址与 React Router basename。必须保留开头和结尾的斜线。预览时与构建时使用相同值；Linux CI 可使用 `SITE_BASE=/hlib_website/ pnpm build`。

仓库已公开并绑定 GitHub 远端，Pages 使用 GitHub Actions 发布。推送到 main 或手动运行 Deploy GitHub Pages 工作流后，将执行完整检查并发布 build/client。部署基址从 GitHub Pages 元数据读取，无需手动维护仓库路径。

网站地址：[HLib](https://zoti321.github.io/hlib_website/)。工作流见 `.github/workflows/deploy.yml`。独立域名与 DNS 暂不配置，未知地址使用 GitHub Pages 默认 404。

## 规划与素材

- [技术选型与架构](planning/architecture.md)
- [产品与首发内容](planning/product-and-content.md)
- [品牌基线](planning/brand-guidelines.md)
- [应用源码研究](planning/source-audit.md)

网站与应用的许可证、截图授权及正式隐私说明仍需确认；当前没有擅自添加许可证或跟踪统计。
