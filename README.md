# DaG

DaG 是基于 Voyager 的个人 Gemini 浏览器扩展。侧栏按项目整理对话，可以为项目设置首轮指令。工具栏里的 DaG 面板分别调整阅读宽度、正文字号和 Markdown 标题大小。

## 本地安装

在仓库根目录运行 `bun install --frozen-lockfile` 和 `bun run build:dag`。在 Chrome 或 Edge 的扩展管理页开启开发者模式，选择「加载已解压的扩展程序」，打开 `dist_dag` 目录，然后刷新 Gemini。开发时用 `bun run dev:dag` 监听源码，重新加载扩展并刷新页面即可试用。

本地日常验证运行 `bun run test:dag`，覆盖阅读设置、项目首轮指令和文件夹导入导出。完整的上游测试可用 `bun run test` 运行。本地测试默认使用一个 worker。

## 从 Voyager 迁移项目

在 Voyager 的 Gemini 侧栏选择「导出文件夹」，保存 JSON，再停用 Voyager。启用 DaG 后刷新 Gemini，在 DaG 的侧栏选择「导入文件夹」并使用合并模式。文件夹层级、对话引用和项目首轮指令随文件一起迁移。打开一个旧项目，核对指令并点开一条对话。

使用多个账号且之前开启了账号隔离时，分别导出每个账号的 JSON。先在 DaG 中勾选「按 Google 账号分开项目」，再切到相应账号导入。DaG 使用独立的扩展身份、文件夹键和备份命名空间。

DaG 的本地构建只在 `gemini.google.com` 上运行。上游项目代码保留在仓库中，DaG 的入口位于 `src/pages/dag/`。原项目及许可证见 [Voyager](https://github.com/voyager-crew/voyager) 和 [LICENSE](LICENSE)。
