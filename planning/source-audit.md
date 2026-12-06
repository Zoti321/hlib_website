# Hentai Library 应用源码审查与官网内容依据

审查日期：2026-12-06（Asia/Shanghai）。范围：公开仓库源码、README、发布工作流、GitHub 最新发行元数据。本文为网站策划依据，不是应用兼容性测试或安全审计。

## 1. 审查快照与证据等级

- 仓库：<https://github.com/Zoti321/hentail_library>。默认分支 `main`；本轮快照 commit：`1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e`。
- GitHub `releases/latest` 在本轮返回 `v0.3.0`，发布时间 `2026-10-01T05:29:01Z`，`draft: false`、`prerelease: false`。标签 commit：`8a8333281b4eef2a3058079d2bafe0af2b19df82`。[发行页](https://github.com/Zoti321/hentail_library/releases/tag/v0.3.0) · [公开 API](https://api.github.com/repos/Zoti321/hentail_library/releases/latest)。这些都是本次查询结果，上线前须刷新。
- **源码已实现**：有可追踪的界面、调用或核心处理实现，不能据此宣称在所有设备与文件上测试通过。
- **README 宣称**：维护者的产品说明；与源码或发行有差异时显式说明。
- **发行事实**：实际 Release 标签、状态与附件；`main` 新功能不能自动算进稳定版。
- **本轮未验证**：没有安装或运行应用，没有构建五个平台，也没有执行下载的仓库脚本、安装依赖或改变应用源码。

以下源码链接固定到本轮 commit，避免分支后续变更使结论失真。下载页的数据应与发行资产分开管理，不能以 `pubspec.yaml` 的 `0.0.1+1` 展示应用最新版本。[pubspec.yaml L1–6](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/app/pubspec.yaml#L1-L6)

### v0.3.0 首发卖点单独核对

以下四项已经专门读取发行标签源码，不是仅依据 main 推断；仍未运行该发行的二进制：

- **本地库 + 自建 WebDAV**：发行 README 明确列出这两种根及本地离线 / WebDAV 联网边界。[v0.3.0 README L3、L24–25](https://github.com/Zoti321/hentail_library/blob/8a8333281b4eef2a3058079d2bafe0af2b19df82/README.md#L24-L25)
- **单页 / 双页 / Webtoon**：发行标签枚举与 README 均有；该版本还保留封面独立双页变体。首页概括为三种阅读方式可行，不把它写成只有三项配置。[v0.3.0 reading_mode.dart L3–20](https://github.com/Zoti321/hentail_library/blob/8a8333281b4eef2a3058079d2bafe0af2b19df82/app/lib/domain/reading/reading_mode.dart#L3-L20)
- **搜索与标签整理**：发行标签查询确实匹配标题、作者、作品、角色，并有标签包含 / 任一 / 排除谓词。[v0.3.0 filter_predicate.rs L137–190](https://github.com/Zoti321/hentail_library/blob/8a8333281b4eef2a3058079d2bafe0af2b19df82/core/crates/core/src/comic/filter_predicate.rs#L137-L190)
- **元数据备份与恢复**：发行标签已有 Flutter 导出 / 导入流程及 Rust 执行实现。导出支持 `.hlmeta.json` 和 `.hlmeta.json.gz`；导入含预览与匹配 / 跳过反馈。范围是元数据，不是全量应用或媒体备份。该版本 payload **没有作者链接 `author_links` 字段**，不要用 main 新增字段扩张稳定版承诺。[v0.3.0 导出流程 L22–64](https://github.com/Zoti321/hentail_library/blob/8a8333281b4eef2a3058079d2bafe0af2b19df82/app/lib/core/metadata/metadata_export_flow.dart#L22-L64) · [v0.3.0 导入流程](https://github.com/Zoti321/hentail_library/blob/8a8333281b4eef2a3058079d2bafe0af2b19df82/app/lib/core/metadata/metadata_import_flow.dart) · [v0.3.0 payload L25–64](https://github.com/Zoti321/hentail_library/blob/8a8333281b4eef2a3058079d2bafe0af2b19df82/core/crates/core/src/metadata_backup/types.rs#L25-L64)

## 2. 名称、身份与面向用户的定位

**已证实名称是 Hentai Library**，而 GitHub 仓库、Dart 包与部分安装文件使用 `hentail_library` / `hentai_library`。网站展示名可保留 **Hentai Library**，短称 **HLib** 作为新的品牌提案；不要为了统一拼写擅自更改应用 ID、仓库地址和安装文件名称。[README L1–3](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/README.md#L1-L3)

建议对外定位：**面向个人收藏的漫画阅读与管理应用，将本地文件夹和自己的 WebDAV 漫画库整理成方便查找、继续阅读的书架。** 这是基于现有能力的编辑建议。用户画像优先覆盖已有本地漫画文件、希望整理收藏的人，以及已有 NAS / WebDAV 的用户。

产品本体为 Flutter 界面与 Rust 核心的 Monorepo，`app/` 和 `core/` 分工明确；这与本项目网站采用 React、Vite、Tailwind CSS、Base UI 不冲突。[README L42–44](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/README.md#L42-L44)

官网不要写成在线漫画内容平台、内置漫画资源站、Komga 类服务端、浏览器阅读器或跨设备云服务。本轮没有获得足够证据支持这些定位。也不把同类参考站的功能移植为本应用事实。

## 3. 下载和平台：以实际发行附件为准

`v0.3.0` 不是 GitHub 标记的预发行，但这不等同于所有平台均达到成熟、免配置安装状态。实际发布的可下载二进制附件有 6 项；GitHub 界面的总附件数还可能包含两份源码压缩包。[v0.3.0 发行及附件](https://github.com/Zoti321/hentail_library/releases/tag/v0.3.0)

- **Windows x64**：`hentai_library_Setup_0.3.0_x64.exe` 和 `hentai_library_0.3.0_windows_x64_portable.zip`，可分别呈现安装版与便携版。发行说明提示自签名签名仍可能触发 SmartScreen；文档应解释文件来源和验证方式，不能称其已获得系统信任。
- **Android arm64**：`hentai_library_0.3.0_android-arm64.apk`。本轮没有发现该发行的 x86 / 32 位 APK 或应用商店安装入口，不宣传“所有 Android 设备”。
- **macOS**：`hentai_library_0.3.0_macos.dmg`。附件名未表达 CPU 架构，不凭名字虚构 Intel / Apple Silicon 通用包结论。
- **Linux x64**：`hentai_library_0.3.0_linux_x64.tar.gz`。不宣传已有 AppImage、deb、rpm 或所有发行版兼容。
- **iOS arm64**：`hentai_library_0.3.0_ios-arm64-nosign.zip`。发行说明明确是未签名的 CI 验证产物，**不能直接安装**。普通用户下载页应标“未提供可直接安装版本”，将构建验证产物放在单独说明中，不做与 Android 同等的“立即安装”按钮。

README 的平台表有 Android、iOS、Windows、macOS、Linux 五项支持勾选，这是工程支持范围，并不足以替代上述安装可用性分层。[README L32–40](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/README.md#L32-L40)

CI 通过 `v*` 标签或手动流程构建发行；iOS 使用 `--no-codesign`，IPA 导出仍有后续阶段注释。网站下载数据建议构建时读取或人工固定已核实的 Release，不在浏览器中依赖未经校验的“最新文件名”猜测。[release.yml L1–48](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/.github/workflows/release.yml#L1-L48) · [iOS 构建段 L407–467](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/.github/workflows/release.yml#L407-L467)

## 4. 已有核心用户流程与功能边界

### 建立并更新个人漫画库

README 与实现支持多个 Library，每个库绑定一个本地文件夹根或用户自己的 WebDAV 根。用户选择库、扫描或同步，再从目录浏览与进入漫画。这里的“同步”指更新该库在本机的目录与元数据，**不应命名为设备间同步阅读进度**。[README L22–30](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/README.md#L22-L30) · [本地扫描入口 scanner.rs L102–190](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/sync/scanner.rs#L102-L190) · [WebDAV 架构约定 ADR-0008](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/docs/adr/0008-multi-library-and-webdav.md)

图片目录有具体约束：目录包含子目录时不直接作为一本漫画；除允许的 `ComicInfo.xml` 外，剩余文件必须是支持的图片，且不能为空。“为什么某文件夹没入库”应是首发排障主题。[parse.rs L85–137](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/resource/parse.rs#L85-L137)

### 阅读自己的漫画文件

- README 明确支持图片目录、ZIP / CBZ、EPUB、PDF，另称 RAR / CBR、7Z / CB7 已识别并纳入同步。[README L14–20](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/README.md#L14-L20)
- 源码的阅读后端已对目录、ZIP / CBZ、EPUB、RAR / CBR、7Z / CB7、PDF 分派真实后端；`v0.3.0` 同样存在 RAR / SevenZ 后端，所以不能简单说这两类“只能扫描、不能阅读”。但本轮没有用真实文件验证压缩算法、加密文件、损坏文件及各平台原生依赖的兼容性。首版格式页可分别标注“README 明示”和“源码实现、待样本验证”。[main backend.rs L24–103](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/reader/backend.rs#L24-L103) · [v0.3.0 对应后端](https://github.com/Zoti321/hentail_library/blob/8a8333281b4eef2a3058079d2bafe0af2b19df82/core/crates/core/src/reader/backend.rs)
- 图片扩展包括 JPG / JPEG、PNG、WebP、BMP、GIF。扩展识别不代表动画 GIF 播放、色彩配置、超大图等均得到验证。[media.rs L1–15](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/resource/media.rs#L1-L15)
- 单页、双页和 Webtoon 纵向阅读、相邻页预加载、翻页自动播放、全屏、阅读进度和历史、系列上下卷属于已说明能力。EPUB 的后端围绕图像条目，不能宣传为完整的文字 EPUB 重排电子书阅读器。[README L16–20](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/README.md#L16-L20) · [reading_mode.dart](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/app/lib/features/reader/domain/reading_mode.dart) · [EPUB 后端实现](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/reader/backend.rs)
- 无痕模式会跳过阅读会话记录路径，适合说明为“不记录本次阅读进度与历史”；它不代表网络匿名、不产生缓存、或操作系统不留痕。[read_session_application_service.dart L35–62](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/app/lib/features/reader/application/read_session_application_service.dart#L35-L62)

### 整理、搜索与备份元数据

源码有作者、标签、作品 / 角色等元数据、内容分级、日期、系列、筛选与排序。当前普通文本查询匹配标题、作者、作品与角色；标签另外有筛选谓词。官网可说“按标题、作者和标签找到收藏”，但文档应区分搜索框与标签筛选，不宣传正文全文检索、OCR 或语义搜索。[filter_predicate.rs L185–235](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/comic/filter_predicate.rs#L185-L235)

有 JSON 元数据导入 / 导出结构，包含漫画路径关联、元数据、标签、作者等；主分支还增加作者链接，稳定版的差异见前述单独核对。它不是漫画媒体文件备份，也不是完整应用数据库、设置和阅读历史备份。迁移教程必须说明范围与原媒体仍需另行保管。[main metadata_backup/types.rs L25–78](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/metadata_backup/types.rs#L25-L78)

标签词典的下载 / 本地 JSON 导入有实现，它支持元数据标签显示相关处理，不能叫“漫画翻译”或 AI 翻译。本轮没有查得正文翻译、OCR、内置漫画下载源、阅读进度云同步的足够实现证据，不将其列入首发卖点。[标签词典下载网关](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/app/lib/features/comic_metadata/infrastructure/services/tag_dictionary/dio_tag_dictionary_download_gateway.dart)

## 5. 不能混入 v0.3.0 下载页的 main 新能力

主分支 README 已增加**将元数据自动写入本地原文件**：每个本地库单独启用，默认关闭，支持目录、ZIP / CBZ、7Z / CB7、EPUB、PDF，排除 RAR / CBR。源码执行器只处理本地库，并且缺省启用值为 false。[README L27](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/README.md#L27) · [store.rs L23–47](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/resource_metadata/store.rs#L23-L47) · [executor.rs L27–64](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/resource_metadata/executor.rs#L27-L64)

与 `v0.3.0` 对比，`core/crates/core/src/resource_metadata/` 的这组实现是主分支新增，发行标签 README 没有该能力。因此网站要么首版省略，要么放入“开发中 / 未包含在 v0.3.0”说明；不能让当前稳定版用户照着不存在的设置操作。[v0.3.0 README](https://github.com/Zoti321/hentail_library/blob/8a8333281b4eef2a3058079d2bafe0af2b19df82/README.md) · [main 元数据写入目录](https://github.com/Zoti321/hentail_library/tree/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/resource_metadata)

阅读模式实现也在演进。与界面文字、入口或模式有关的操作截图与教程应跟随发布标签制作，而不是直接引用 main 截图宣称稳定版已支持。

## 6. 本地数据与网络边界

- 本机目录、元数据和业务状态持久化使用本地 SQLite 等存储；WebDAV 密码的 Flutter 存储实现调用 `flutter_secure_storage`。这只能说明使用方式，不是“所有数据已端到端加密”或“绝对安全”的证明。[db.rs L26–81](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/db.rs#L26-L81) · [凭证存储实现 L1–29](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/app/lib/features/library_admin/infrastructure/repositories/secure_remote_library_credential_store.dart#L1-L29)
- 本地文件阅读可离线；WebDAV 连接用户配置的服务器，默认要求 HTTPS，HTTP 需要显式允许，URL 内嵌用户名密码会被拒绝。不要写“完全无网络”“所有资源离线可读”。远程访问实现会取得整个响应字节后交给读取流；不能仅凭架构说明宣传零下载或逐页流式传输。[webdav_root.rs L6–50](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/library/webdav_root.rs#L6-L50) · [webdav.rs L206–220](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/resource/access/webdav.rs#L206-L220)
- 自动更新检查设置缺省开启；启用后启动协调器会向 GitHub Releases 查询版本，也有手动检查。隐私说明应覆盖这个联网行为。[app_setting.dart L57](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/app/lib/features/app_settings/domain/app_setting.dart#L57) · [app_update_controller.dart L86–113](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/app/lib/features/app_settings/presentation/view_models/app_update_controller.dart#L86-L113) · [更新端点常量](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/app/lib/features/app_settings/application/app_update_constants.dart)
- 主分支有作者资料 / 图像获取实现，涉及 Pixiv、X、Patreon、FANBOX 等第三方，以及用户配置的标签词典 URL。隐私文案需要区分触发条件、目标站点与缓存；本轮未穷举所有触发入口、请求负载或日志，不能据静态检索承诺“永不发送任何用户信息”“无任何遥测”。[author/platform.rs L119–142](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/author/platform.rs#L119-L142) · [第三方资料请求 L196–283](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/crates/core/src/author/platform.rs#L196-L283)

官网自身应与应用隐私分开描述。网站是否加载统计、第三方字体、外部搜索或图床，是网站实施时的新决策，不能由本应用源码代替确认。

## 7. 许可证、反馈与现有素材

Rust workspace 的 `Cargo.toml` 声明 `license = "MIT"`，核心 crate 继承该值。但本轮快照根目录未发现 `LICENSE` / `COPYING`，不能据一个 manifest 宣布整个应用、Flutter 代码、图标、字体、截图与网站内容全部按 MIT 授权。依赖和 vendored 原生组件还有独立授权要求。网站首发前需要仓库维护者补齐应用顶层授权文本、网站代码授权和品牌 / 内容使用范围。[core/Cargo.toml L1–10](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/core/Cargo.toml#L1-L10) · [根目录快照](https://github.com/Zoti321/hentail_library/tree/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e)

首发反馈入口推荐连接现有 [GitHub Issues](https://github.com/Zoti321/hentail_library/issues)，代码入口连接 [GitHub 仓库](https://github.com/Zoti321/hentail_library)。本轮未证实维护中的客服邮箱、Discord、Telegram、赞助或正式社区入口，不生成虚构链接。提交问题教程应提示附上系统、版本、格式与复现步骤，并去除私人路径、账号凭证和不便公开的封面。

仓库 README 引用了 `static/screenshot/image_1.png` 至 `image_6.png`，可作为桌面 / 紧凑布局素材盘点线索；没有验证图片授权与当前发行一致性。官网优先重新制作使用自有或授权封面、没有个人路径和凭证的真实截图，避免默认沿用仓库中的收藏封面。[README 截图区 L5–10](https://github.com/Zoti321/hentail_library/blob/1c18c83e4dc82c27b48a6ae4ac62b65ac2ee988e/README.md#L5-L10)

## 8. 官网首发建议

以下是策划建议，不是新的应用功能承诺。

首屏主标题建议：**把漫画收藏，整理成自己的书架。** 副标题建议：**阅读本地文件，连接自己的 WebDAV 漫画库，用作者、标签与系列整理收藏，接着上次的位置继续读。** 主行动为“下载应用”，次行动为“开始使用”。主下载入口先让用户明确选择平台，iOS 显示当前限制。

首页三项主能力：

1. **自己的漫画库**：从本地文件夹开始，也可连接自己的 WebDAV；多库分别管理。配合清楚的离线 / 联网边界。
2. **适合漫画的阅读方式**：单页、双页与纵向阅读，记录进度，系列连续阅读。以当前发行能真实演示的功能制作截图。
3. **收藏多了，也找得到**：作者、标签、系列与筛选，辅以元数据整理。不要将文本查询描述成漫画正文全文搜索。

建议首批任务型文档，内容以 `v0.3.0` 为第一条发布基线：

1. `开始使用 / 安装应用`：平台、附件选择、Windows 安装版 / 便携版、Android arm64、iOS 当前限制。
2. `开始使用 / 建立第一个本地库`：准备漫画文件、选择根目录、扫描、打开第一本。
3. `漫画库 / 连接 WebDAV`：地址、HTTPS、凭证、同步与断网行为；把自建服务器准备要求单列。
4. `阅读 / 阅读模式与常用操作`：单页 / 双页 / 纵向、全屏、进度、系列上下卷；桌面快捷键仅列已在发行验证的按键。
5. `整理 / 作者、标签、系列与筛选`：明确搜索框与筛选入口。
6. `数据 / 元数据备份与恢复`：JSON 备份内容与不包含的媒体、历史、设置；导入前准备。
7. `参考 / 文件格式与文件夹规则`：图片目录约束、格式支持状态、压缩包限制；RAR / 7Z 加入样本验证表后再增强承诺。
8. `排障 / 扫描不到、打不开、连接失败`：按任务建立排障入口，覆盖非法目录结构、文件权限、WebDAV TLS / 认证与网络问题。
9. `帮助 / 更新应用与提交问题`：版本核对、发行来源、反馈模版与脱敏。
10. `隐私与数据`：本地数据、用户自建服务器、更新检查、可选第三方资料与词典请求，以及官网自己的网络行为。

资源元数据自动写入暂不放稳定版上手教程；待含该功能的新版本发行后补充“写入原文件的范围、开关与故障恢复”。删除漫画、回收站、移除库、清空应用数据等破坏性操作的教程，也必须核对发行版本中的真实影响后再给步骤。

## 9. 上线前仍需补齐的事实

- 顶层应用 / 网站 / 品牌与素材授权，不能以公开仓库替代许可证。
- 维护者认可的应用名称和短称；`hentail_library` 仓库拼写暂保留为技术标识。
- 在真实设备上验证当前发行的安装、首次扫描、阅读和 WebDAV；尤其是 macOS CPU 架构、Linux 依赖、最低系统版本、RAR / 7Z / EPUB 边界。
- 以发行标签制作脱敏截图，形成至少“安装→建库→阅读”的一条完整路径。
- 稳定版与开发版内容标记，避免 main 文档领先于下载版本；上线时重新查询 Release。
- 维护者确认应用隐私说明的完整网络行为，尤其第三方作者资料获取的触发入口、日志与缓存。

本轮仅新增此研究文件。临时源码位于系统临时目录，未改变应用 checkout、未安装或构建、未执行任何删除操作。
