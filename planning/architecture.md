# HLib 官网技术选型与架构

更新日期：2026-12-06。状态：已初始化并推送公开 GitHub 仓库；完成首页、中文 MDX 页、Base UI 主题菜单和静态构建。本轮启用 GitHub Pages Actions 发布，使用默认 github.io 项目站地址。

## 决策状态说明

- **用户已确认**：产品官网与文档站；React、Vite、Tailwind CSS、Base UI；M3 视觉交互风格；简体中文优先、后续英文；GitHub Pages；包管理器 pnpm。
- **推荐基线**：TypeScript、React Router Framework Mode 全路径预渲染、Markdown/MDX、Pagefind、pnpm、GitHub Actions、单站点两套布局。已按本轮初始化授权接入核心工程；完整内容管线、搜索界面和发布功能仍按实施阶段推进。
- **实现时验证**：依赖版本组合、MDX、中文搜索、仓库子路径、Base UI 组合、首屏主题与 hydration。
- **本轮产品与品牌决定**：官网名 HLib，保留原全称 Hentai Library；个人漫画库定位；中性灰品牌；基于发行版的十篇任务文档；优先自有域名 + GitHub Pages。详见 [产品与内容方案](product-and-content.md) 和 [品牌基线](brand-guidelines.md)。
- **待完成**：网站远端与域名取得、真实截图、实机验证、许可与隐私确认，以及尚未实现的内容管线与发布细节，见第 12 节。

## 1. 已确认的需求

- 用途：HLib（原项目全称 Hentai Library）的产品官网和使用文档，应用仓库技术名保留 hentail_library。
- 已确认技术方向：React、Vite、Tailwind CSS，交互组件原语选择 Base UI。
- 部署：GitHub Pages，交付纯静态产物；优先绑定自有域名，未持有域名时先用网站仓库的 github.io 地址。
- 设计：Material Design 3 视觉与交互风格，无需逐个组件严格复刻规范；主色暂为中性灰，后续替换语义变量。
- 语言：首版简体中文，后续英文。
- 文件操作：禁止批量删除；如需删除，只能逐个操作明确路径的文件。

工作区已初始化网站应用与本地 Git（main 分支），远端 GitHub 仓库尚未绑定。应用资料已从 [Zoti321/hentail_library](https://github.com/Zoti321/hentail_library) 的 main 与 v0.3.0 标签分析，证据见 [源码研究](source-audit.md)。本轮确定的官网名称和内容见 [产品与内容方案](product-and-content.md)；应用代码、应用名和仓库未修改。

## 2. 推荐技术栈

**React + TypeScript + Vite + Tailwind CSS + Base UI + React Router Framework Mode 预渲染 + MDX + Pagefind。**

Base UI 与 pnpm 已由用户确认；其余工具作为工程基线接入，当前实现范围见第 14 节。

- React、TypeScript：页面、交互与配置类型。
- Vite：开发与构建，接入 React Router、Tailwind 和 MDX 插件。
- Tailwind CSS：主要样式方案，通过官方 `@tailwindcss/vite` 插件集成；采用 CSS-first 配置，已锁定并构建验证 4.3.5。
- Base UI（@base-ui/react）：唯一的主要无头交互库，按需封装本站 M3 风格组件。
- React Router Framework Mode：路由、布局、元数据与构建期预渲染。采用 `ssr: false` 并配置全部公开页面的预渲染路径，线上无 Node 服务。
- `@mdx-js/rollup`：在 Vite 中编译 Markdown/MDX。结合 `remark-gfm` 支持常用 Markdown 扩展；标题锚点、页内目录等通过构建期处理生成。
- Pagefind：对预渲染后的文档 HTML 建立本地搜索索引，运行时静态托管索引，无独立搜索服务。
- pnpm 10.34.9、唯一 pnpm-lock.yaml：直接依赖固定版本，CI 使用 frozen-lockfile。
- TypeScript、ESLint、Prettier：类型、代码和格式检查；构建脚本校验文档数据与内部链接。

此处选择的是 Vite 支撑的 React Router Framework Mode，不是只安装普通 React Router 后生成单个 HTML 的纯客户端方案。官方已支持构建期渲染并在静态文件服务器托管，具体配置和产物需用最小项目验证。

### 核心取舍

用户偏好 Vite + Tailwind，且官网需要较高的视觉自由度，因此采用可组合的静态站架构。相应维护成本是：侧栏、目录、搜索集成和内容检查由项目负责，不能假定 Vite 已包含这些文档功能。

Docusaurus 不再作为主方案。未来若维护复杂文档的成本超过主题定制收益，可以重新评估成熟文档框架；首期不混用两个框架。

不引入独立后端、数据库、CMS、全局状态库或 monorepo。局部交互用 React 状态；主题是少量共享状态。

## 3. 站点结构

以下路径相对站点部署基址，采用稳定英文 slug、中文正文。基于应用源码形成的首批十篇文章及准确路径见 [首发文档目录](product-and-content.md#6-首发文档目录)，本节保留顶层结构。

- `/`：产品首页，定位、真实截图、核心功能、下载和入门入口。
- `/download/`：官方下载、实际支持平台、安装说明及历史发行入口。
- `/docs/getting-started/`：从安装到首次完成核心操作。
- `/docs/guides/…/`：按用户任务编排的指南，分类待应用功能核实。
- `/docs/faq/`：常见问题和排查。
- `/about/`：源码、社区与反馈渠道。
- `/privacy/`：根据真实数据处理行为编写，发布前核实。
- `/404.html`：未知路径的恢复入口。

顶栏保持“下载 / 文档 / 关于 / GitHub”，文档提供搜索。首版更新日志链接应用 GitHub Releases，需要独立公告时再添加 `/news/`。

参考分工：Mihon 的下载与入门路径、Komga 的产品和文档整合、Kazumi 的产品展示与独立下载页。未检查参考站源码，不推断其完整依赖栈。

## 4. 页面与模块边界

**站点外壳**：品牌、顶栏、页脚、主题与移动端公共导航。

**产品布局**：首页、下载和关于，强调截图、功能叙述与下一步操作。

**文档布局**：桌面侧栏、正文、页内目录，移动端导航和目录折叠；提供标题链接、前后篇导航。

**内容管线**：构建期读取 Markdown/MDX 和元信息，生成文档清单、导航与预渲染路径；页面按路由加载对应文章，不把全部正文打包进首页。

**发布管线**：静态构建 → 搜索索引 → 元信息与产物检查 → GitHub Pages。

产品与文档共用 M3 变量和必要组件。公共组件只抽取实际重复的元素，避免先建设一套通用 UI 框架。

## 5. 目标目录

以下是目标目录；当前只初始化已需要的工程文件，未列为已完成的内容管线和页面仍待实现。采用 React Router Framework Mode 默认的 `app/` 约定；不要同时维护另一套 `src/pages/` 路由。

```text
hlib_website/
├── planning/
│   └── architecture.md
├── app/
│   ├── root.tsx                   # HTML 外壳、元信息、主题初始化
│   ├── routes.ts                  # 页面路由定义
│   ├── routes/
│   │   ├── home.tsx
│   │   ├── download.tsx
│   │   ├── about.tsx
│   │   ├── privacy.tsx
│   │   ├── docs-layout.tsx
│   │   ├── doc.tsx                # 按已校验的文档 slug 加载正文
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── site/                  # 顶栏、页脚、主题切换
│   │   ├── product/               # 截图、特性和下载区块
│   │   ├── docs/                  # 侧栏、目录、提示框、搜索
│   │   └── ui/                    # 实际复用的 M3 风格基础组件
│   ├── content/
│   │   └── docs/
│   │       └── zh-CN/             # 首版文档，英文启动时再加 en/
│   ├── config/
│   │   ├── site.ts                # 品牌、域名、基址、导航与外链
│   │   └── downloads.ts           # 平台、下载与安装说明链接
│   ├── i18n/
│   │   └── zh-CN.ts               # UI 文案，英文启动时再加 en.ts
│   └── styles/
│       ├── app.css                # Tailwind 入口与主题变量映射
│       ├── tokens.css             # M3 明暗语义变量
│       └── prose.css              # 文档正文排版规则
├── scripts/
│   ├── content.ts                 # 生成并校验文档清单，初始化时明确产物位置
│   └── check-output.ts            # 链接、静态文件与预渲染覆盖检查
├── public/
│   ├── img/
│   └── .nojekyll
├── .github/workflows/
│   ├── checks.yml
│   └── deploy.yml
├── react-router.config.ts
├── vite.config.ts
├── package.json
└── pnpm-lock.yaml
```

`content.ts` 运行于构建阶段，使用 Node 文件 API。浏览器不得导入 Node API。生成的轻量元信息和正文模块映射应分开，生成文件不手动编辑。

## 6. 文档内容管线（目标）

首版每篇文档使用统一 frontmatter：`title`、`description`、`slug`、`section`、`order`，可选 `updatedAt`。正文优先普通 Markdown，仅需组件时使用 MDX；frontmatter 要明确接入解析，不能假定 MDX 自动导出这些字段。

构建期读取内容并校验：字段必填、slug 唯一、排序稳定、路径安全、内部链接有目标。仅编译仓库内受版本控制的 MDX 内容。

一份文档清单产生三类结果：

1. 文档导航、前后篇和标题等轻量数据。
2. 每篇正文的按需模块加载映射。
3. 所有文档的实际路由列表，供预渲染与 sitemap 使用。

标题锚点和页内目录使用同一套生成规则，支持重复标题和中文标题。不要在浏览器运行时另写一套规则重新猜测 ID。

新增文章的目标流程是“增加内容文件和元信息 → 构建校验 → 自动进入导航、静态页面及搜索”，避免另改三份路径列表。

## 7. Tailwind 与 M3 如何结合

Tailwind 负责样式组织，M3 负责设计语言，两者兼容。先定义语义变量，再映射到 Tailwind theme，使组件使用 `bg-primary`、`text-on-primary`、`bg-surface` 等完整、可被静态扫描的类名。

语义变量包括 primary/on-primary、primary-container/on-primary-container、surface/on-surface、surface-container、outline、error/on-error；分别定义明暗色值。业务组件不散落硬编码品牌色，不动态拼接 Tailwind 类名。

- 配色、圆角、排版与状态统一遵循 M3 风格。
- 文档正文以中文阅读体验为优先，正文约 16–18px 和舒适行距作为起点。
- 按钮、链接、选中导航、代码块、提示框、目录与搜索一起适配主题。
- 手动主题选择覆盖系统偏好；在首屏绘制前读取已存偏好，确保预渲染与 hydration 一致，存储不可用时有回退。
- 键盘焦点可见、图标按钮具备名称、图片有替代文本；动效尊重 reduced motion。

### 组件库决策：Base UI 已确认

用户于 2026-12-06 选择 Base UI。采用 **Base UI 行为原语 + Tailwind 样式 + 站点 M3 语义变量**。只封装实际使用的组件，不建设完整 MD3 组件库。

- Base UI：唯一的主要无头交互库，使用 `@base-ui/react` 的组件入口。
- Tailwind：页面布局、响应式与组件外观。
- 站点主题：统一管理 M3 语义色、形状、排版、状态和明暗主题。
- 原生 HTML：正文、链接、静态卡片及简单交互。

无头库不会自动完成 M3。surface 层级、触控尺寸、hover/focus/pressed 状态、选中指示、动效和 reduced-motion 仍需本站定义与验证。

### 首版组件分配

- 主题选择：Base UI Menu，亮色、暗色、跟随系统三个选项。
- 移动导航：定位到侧边的 Base UI Dialog；首版不要求拖拽和停靠点。
- 搜索：Pagefind 负责索引与查询。先评估其现成 UI 的样式适配；若不能满足 M3 与导航体验，使用 Base UI Dialog + Pagefind API。两条路线只保留一个浮层和焦点管理器，不嵌套两套完整弹窗。
- 截图放大：产品确需时复用 Dialog，图片缩放与手势不是其自动提供的能力。
- FAQ：简单折叠用原生 details/summary，复杂受控需求出现后再用 Accordion。
- 下载与文档导航：原生链接，脚本加载前仍可访问；操作使用语义正确的 button。

搜索结果以真正链接呈现，不默认套用 Combobox/listbox 语义或引入命令面板库；先确定实际键盘交互模型。

### 封装与验证规则

`app/components/ui/` 封装少量本站需要的 M3 样式组件，保留有用的原语组合能力；不创建跨组件库的通用适配层。仅转发有用途的 props/ref，确保标签与焦点行为。

Portal 内容必须继承主题，语义变量尽量放在 document 根节点。浮层统一层级与动效，路由跳转后关闭导航，并按交互意图恢复或迁移焦点。关键内容和链接保持可读取、可访问，不依赖脚本才能出现。

最小验证：搜索入口与弹窗、主题菜单、手机导航。检查键盘、Tab、Escape、焦点恢复、滚动锁定、中文输入法、主题继承、SSR/hydration、路由跳转和实际包体。

### 已评估但不采用的路线

- md3.io：保留为 M3 设计参考，不作为首版运行时依赖；此前 material/react、Shadow DOM、SSR 桥接的评估不属于当前实现方案。
- Radix Primitives、React Aria：本轮不引入，避免与 Base UI 职责重叠。
- MUI、完整 shadcn/ui 集合：首版不引入。

资料（此前已查证，本轮未重新联网）：[Base UI](https://base-ui.com/react/overview/about)、[Dialog](https://base-ui.com/react/components/dialog)、[md3.io React](https://md3.io/develop/frameworks/react/)、[Radix](https://www.radix-ui.com/primitives/docs/overview/introduction)、[React Aria](https://react-aria.adobe.com/)。选用 Base UI 是用户决策，本站组合尚未实测。

## 8. 搜索与国际化

Pagefind 在构建完成后索引文档正文，排除导航和页脚；搜索界面按需加载，优先利用其现成 UI 并通过样式变量适配主题。遇到明确限制再做自定义 UI。

Pagefind 官方说明中文分词需要 extended release；当前 1.6.0 npm 包已实测运行 Extended 版本。页面 HTML 使用明确的 `lang="zh-CN"`，并测试无空格词语、标题、正文、结果锚点和仓库子路径下的索引资源加载。

首版中文 URL 不加语言前缀。内容按 `zh-CN/` 存放、UI 文案集中维护，后续英文使用 `/en/` 与独立内容目录。页面正确输出 lang、canonical 和有真实翻译对应关系的 hreflang；英文尚未准备好前不展示空的切换入口。

初期文案规模较小，使用类型化字典和显式 locale 足够；出现复数、复杂插值或更复杂的翻译流程时，再评估 i18n 库。

## 9. 静态生成与 GitHub Pages

React Router Framework Mode 的预渲染将页面在构建期写为 HTML 和客户端导航所需的数据文件。线上只发布客户端静态产物，建议发布目录为默认 `build/client/`，以锁定版本的实际构建结果为准。

- 设置 `ssr: false`，为首页、产品页和所有文档配置预渲染。
- 动态 `/docs/:slug` 或通配路由的具体路径必须由内容清单枚举；单独 `prerender: true` 不会推导动态参数。
- 无服务端 actions、动态 API、运行时 SSR 或需要在线 Node 才能生成的页面。
- 所有内容页面必须在静态产物中存在；不能依赖托管方将任意路径重写到首页。
- 不以复制首页为 404 的跳转脚本替代逐页生成。构建实际可独立显示的 `404.html`，任意未知路径下的资源及首页入口也要正确。

优先采用自有域名 + GitHub Pages，域名注册和 DNS 配置不由 Pages 自动完成，网站仓库也尚未创建或绑定。自有域名路径基址使用 `/`；没有域名时先用网站仓库的 github.io 项目站。详情及官方依据见 [域名方案](product-and-content.md#8-域名与-github-pages)。

站点配置集中提供域名与部署路径。例如项目站路径可能为 `/hlib_website/`，但实际仓库名尚未确定。Vite 资源 base、React Router basename、内容链接、搜索、canonical 和 sitemap 必须一致；具体参数组合在最小验证阶段落实。

内部路由链接使用路由机制，图片和静态搜索文件使用部署资源基址；不要给路由链接重复叠加 basename。公开 URL 统一尾斜线，核对实际目录形式的 HTML 输出。

CI 流程：

1. 安装锁定依赖，生成内容清单，执行类型、代码、格式检查。
2. 生产构建，完成全部路由预渲染。
3. 针对客户端静态目录运行 Pagefind，生成索引；生成 sitemap 等静态元信息。
4. 检查内部链接与锚点、预渲染覆盖、搜索索引和资源路径。
5. PR 到此停止；主分支通过检查后，上传完整静态目录，由官方 Pages 部署流程发布。

部署任务按需使用 `pages: write`、`id-token: write`，配置部署环境和并发控制，构建任务只读取源码。只上传客户端产物，不上传源码或构建阶段的服务端文件。

## 10. 下载数据

首版在配置中维护已核实的官方发行链接，网站引导到应用 GitHub Releases。2026-12-06 核实的最新公开发行为 v0.3.0（2026-10-01），已见 Windows x64 安装/便携、Android arm64 APK、macOS DMG、Linux x64 包；iOS 只有不可直接安装的未签名 CI ZIP，不作为普通安装入口。准确资产、版本限制与证据见 [源码研究](source-audit.md) 和 [下载页规格](product-and-content.md#5-下载页规格)。正式上线前刷新发行信息。

用户访问页面时不必调用 GitHub API。后续需要自动同步时，再由构建任务获取发行元数据、校验并固化；令牌只存在 CI，获取失败不得显示未经核实的“最新版”。

## 11. 实施阶段与验收

**阶段一：技术验证。** 一个首页、两篇含中文与重复标题的文档，加主题菜单、手机导航和搜索入口，串起 Base UI、内容生成、MDX、Tailwind、静态路由与 Pagefind。分别验证根路径和仓库子路径。用不提供 SPA 回退的静态服务器检查直接访问、深层刷新、HTML 中已有正文、客户端跳转及 `.data` 和搜索文件请求。

**阶段二：M3 与页面骨架。** 建立主题变量、站点外壳、产品和文档布局，覆盖明暗色、首屏主题、手机菜单、长标题和长文档。

**阶段三：真实内容。** 确认名称、源码、平台、截图和核心功能，完成首页、下载、入门与 FAQ，核查隐私说明。

**阶段四：发布。** 配置实际仓库基址和 Pages，执行断链、404、SEO、下载、键盘导航和手机验收。

已完成初始化工程与根路径构建：React Router + MDX、Base UI 主题菜单、Pagefind Extended 中文索引均已接入。动态内容清单、搜索界面、移动导航和浏览器交互的完整验收仍需随实现推进；没有部署。

## 12. 还需要补充什么

### A. 产品资料已形成基线，剩余上线事实

官网名 HLib、个人漫画库定位、中性灰视觉、三项首页能力和十篇首发文档已依据本轮授权与源码研究确定；不再等待用户逐项提供。品牌草案、SVG 标志、PNG 品牌板与 CSS/JSON 变量已创建。

正式上线前仍需完成：

1. 网站远端 owner/name、默认分支及域名持有/注册；品牌候选域名尚未核验可用性或购买。
2. 当前公开发行在真实设备上的安装、本地库与 WebDAV 流程验证，最低系统与 macOS 架构不能凭工程目录推断。
3. 基于发行版制作可公开、无私人数据且使用授权封面的真实截图。
4. 应用与网站顶层许可、品牌/素材使用范围，以及应用隐私网络行为的完整确认；当前不将整仓概括为已明确 MIT 许可。
5. main 与公开发行内容边界，元数据自动写回等 main 能力不进入 v0.3.0 上手教程。

这五项不阻塞技术小样；已有功能证据详见 [源码研究](source-audit.md)。

### B. 可按默认值推进，首次实现时落实

- **版本**：锁定 React、Vite、Tailwind、React Router、Base UI、MDX、Pagefind 的兼容组合；Node 使用满足要求的受支持 LTS。采用 pnpm 10.34.9、pnpm-lock.yaml 与 CI pnpm install --frozen-lockfile；具体已锁定版本见 package.json。
- **内容处理**：确定 frontmatter 解析、Markdown 扩展、标题锚点/目录生成、代码高亮；优先构建期处理，文档清单统一驱动路由、导航和 sitemap。
- **搜索 UI**：比较 Pagefind 现成 UI 定制与 Base UI Dialog 组合成本后保留一种。验证中文输入法、Enter 行为和异步结果顺序。
- **字体图标**：建议统一 Material Symbols 风格，按需使用 SVG；正文先用系统中西文字体，品牌确需时再自托管字体。资源许可和具体工具在实现时核实，不引入多套图标或全量中文 Web 字体。
- **测试**：建议内容管线使用轻量单测，有需要时采用 Vitest；关键浏览器流程使用 Playwright。每个 PR 执行格式、类型、代码检查和生产构建；具体测试范围随实现明确。
- **支持范围**：建议现代 Chrome、Edge、Firefox、Safari 和主流手机屏幕；最低浏览器版本、必须验证的真机由目标用户决定。
- **SEO 与可访问性**：统一标题、description、canonical、OG 分享图、robots 和 sitemap；建议以 WCAG 2.2 AA 为实现与检查目标，不声称自动合规。
- **性能素材**：正文按页面加载，搜索按需加载；图片声明尺寸、区分首屏和延迟加载。先测量包体、布局偏移与加载表现，再确定预算。
- **主题**：亮/暗/跟随系统，用户选择本地持久化；根节点变量供 Portal 继承，存储不可用时回退。
- **维护**：初始化 Git、README 和环境说明，确定网站代码/内容许可与素材署名，落实 PR 检查和主分支发布规则；许可证、推送与发布不在本轮擅自决定或执行。

以上工作按实施范围逐步完成，当前工程初始化记录见第 14 节，不需要逐项阻塞询问；涉及品牌、产品事实、正式地址或授权的事项需要资料确认。

### C. 延后范围

首版不做独立后端、数据库、CMS、账户、全局状态库、monorepo、PWA/Service Worker 离线缓存、AI 搜索或复杂动效库。默认不加入访客分析和第三方跟踪，需要时再评估。

英文翻译、独立博客、版本化文档和自动同步发行信息在实际维护需求出现时启用；保留内容与配置边界，不提前建设完整平台。

## 13. 官方资料与查证范围

以下是选型依据。初始化期间已重新核对 React Router、Vite、Tailwind CSS、Base UI、Pagefind 和 GitHub Actions 官方资料，并通过 pnpm 注册表与实际构建锁定当前工程组合；其余产品方案仍按相关章节标明的范围验证。

- [React Router 预渲染](https://reactrouter.com/how-to/pre-rendering)：确认 Framework Mode 预渲染、静态托管、动态路径枚举及 HTML/data 产物。
- [Tailwind CSS 的 Vite 集成](https://tailwindcss.com/docs/installation/using-vite)：确认官方 Vite 插件与 CSS 导入方式。
- [MDX 的 Rollup/Vite 插件](https://mdxjs.com/packages/rollup/)：确认 `@mdx-js/rollup` 支持 Vite。
- [Pagefind 多语言搜索](https://pagefind.app/docs/multilingual/)：确认 lang 索引隔离及 extended release 中文分词。
- [Material UI 官方概览](https://mui.com/material-ui/getting-started/)：其当前声明支持 Material Design 2。
- 参考站：[Mihon](https://mihon.app/)、[Komga 中文站](https://komga.org/zh/)、[Kazumi](https://kazumi.app/)。仅参考可见信息架构，产品能力以本应用资料为准。

架构、目录、路由与设计策略是针对本项目的工程建议。


## 14. 工程初始化记录（2026-12-06）

- 包管理器改为用户选择的 pnpm 10.34.9，使用唯一 pnpm-lock.yaml。现有 Corepack 可直接管理此版本，未改动全局 Node 配置。
- 当前 Node 22.19；项目支持 Node 22.13+（22.x）和 24.x，CI 使用 Node 22。React Router 7.18.7 兼容当前 Node，Vite 为 8.4.1。
- 已安装 React 19.3.1、Tailwind CSS 4.3.5、Base UI 1.9.0、TypeScript 5.9.3、MDX 3.1.1、Pagefind 1.6.0 和 ESLint 10.16.0，直接依赖固定版本。
- 首页与一篇中文 MDX 入门页用于验证工程链路；保留品牌变量源文件，由 Tailwind 映射语义名称。亮/暗/跟随系统菜单使用 Base UI。
- pnpm check 包括格式、代码、类型、部署基址单测、生产预渲染和静态产物检查；Pagefind 实际运行 Extended 中文索引。CI 额外检查仓库子路径构建。
- 仅初始化本地 Git；没有创建远端、推送、配置域名或发布。Pages 发布工作流、独立静态 404、正式内容、内容清单、搜索界面与 SEO 发布资料留至后续阶段。
- React Router 7 与 Vite 8 的组合会输出 envFile 弃用与 v8 future flag 提示，目前不阻断构建；升级框架前需要重新验证。


## 15. GitHub Pages 发布配置（2026-12-06）

- 远端仓库：Zoti321/hlib_website，用户已明确要求公开，main 跟踪 origin/main。
- Pages 发布源设为 GitHub Actions；main 推送或手动触发 deploy.yml 后执行 pnpm check，再上传 build/client，由独立部署任务发布。
- 构建仅授予 contents:read 和 pages:read；部署仅授予 pages:write 与 id-token:write，使用 github-pages 环境，不配置个人访问令牌。
- SITE_BASE 从 configure-pages 的 base_path 输出生成，当前为 /hlib_website/；文档与搜索结果继续通过统一基址构建。
- 目标网址 https://zoti321.github.io/hlib_website/；独立域名不配置；暂用 GitHub Pages 默认 404。
- 第 14 节为此前初始化记录；当前发布配置取代其中关于尚未推送与尚未部署的阶段状态。
