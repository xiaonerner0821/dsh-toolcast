<p align="center"><img src="icon.svg" alt="" width="88"></p>

# dsh-toolcast

中文 · [English](README.md)

**看着 AI 干活，一次一个工具调用。** dsh-toolcast 是一个 DeepSeek Harness（DSH）插件：AI 工作期间，在对话输入框上方放一块实况面板，始终跟随最新的活动，并把每类工具调用画成你脑海里的样子。

<p align="center"><img src="docs/media/toolcast.gif" alt="Toolcast 随工具和代理状态切换，在左栏用细粒子组成对应图标" width="760"></p>

<p align="center"><a href="docs/media/toolcast-demo.mp4">▶ 观看面板演示（MP4）</a></p>

## 每类工具都有自己的面板

| 终端 | Git Diff（统一 / 并排） |
|---|---|
| ![终端面板](docs/screenshots/terminal.png) | ![Diff 面板](docs/screenshots/diff.png) |
| **代码编辑器** | **思考** |
| ![编辑器面板](docs/screenshots/editor.png) | ![思考面板](docs/screenshots/think.png) |
| **搜索** | **网页搜索** |
| ![搜索面板](docs/screenshots/search.png) | ![网页搜索面板](docs/screenshots/web-search.png) |
| **查看图片（悬停放大）** | **子代理** |
| ![图片面板与悬停大图](docs/screenshots/image-hover.png) | ![子代理面板](docs/screenshots/subagent.png) |
| **上下文注入** | **待办** |
| ![上下文注入面板](docs/screenshots/context.png) | ![待办面板](docs/screenshots/todo.png) |
| **代理来信** | **代理复核失败** |
| ![带信封徽章的粒子左栏](docs/screenshots/agent-incoming.png) | ![带红叉徽章的粒子左栏](docs/screenshots/agent-failed.png) |

演示使用中文界面；录制方式见[素材说明](docs/README.md)。

左栏图标由细粒子组成，工具切换时，粒子会就近直达下一个图形。代理来信时注意右下角的信封；代理完成和失败分别用绿勾和红叉表示。即使终端与 DSH 使用不同的配色，粒子也按终端自己的底色显示。

## 覆盖的工具调用

| 调用 | 面板 |
|---|---|
| 运行命令（`pwsh`、`bash`、`terminal_send`） | 终端：上方提示符与着色命令，下方输出与退出码 |
| 终端与后台任务（`terminal_*`、`job_*`） | 终端：`❯ 工具 --参数` 与返回内容 |
| 写入（`write`） | 代码编辑器：标签页、行号、语法高亮，跟随最新几行与光标 |
| 编辑（`edit`、`apply_patch`） | Git Diff：行级与行内变化、+/− 统计，统一或并排布局 |
| 思考 / 撰写回复 | 大脑动画（或羽毛笔）与最新几行内容 |
| 读取（`read`）/ 查看图片（`read_image`） | 只读编辑器 / 图片相框（真实缩略图、悬停放大、尺寸与主色） |
| 搜索（`grep`、`glob`、`lsp`、`session_search`） | 搜索框与结果列表，命中高亮 |
| 网页（`web_search`、`web_fetch`、MCP 搜索工具） | 浏览器：地址栏与结果卡片或正文 |
| 代理通信（`subagent`、`subagent_fork`、`send_message`、`wait_agent`） | 左侧为代理状态，右侧显示任务、发出的消息或本轮最近来信。投递回执与回复分开；每条收到的代理消息可以在本轮时间轴回看。 |
| 后台子代理完成 | 显示 DSH 的完成通知及其随附的最终答复（如有），不读取子代理自己的思考或完整会话。 |
| 上下文注入（指令文件、技能目录、载入的技能、引用的会话、运行环境快照、通知、工具变更） | 注入面板：每条注入一张卡片，标明类型、来源和有上限的预览；一轮开始时的一批注入合成一个面板 |
| 待办（`todo_write`） | 进度环与清单 |
| 界面与脚本（`a2ui_render`、`render_ui`、`workflow`、`cordis_run`） | 编辑器流式显示正在生成的程序 |
| 交付文件（`present`） | 文件卡片 |
| 其他（目标、定时任务、技能、插件、记忆、MCP、运行时检查…） | 检查器卡片：图标、主信息、参数胶囊、结果（JSON 自动格式化） |

询问用户（`ask_user_question`、`a2ui_ask`）沿用 DSH 原生面板，提问期间实况面板让位。

## 行为

- **跟随最新**：短时间内连续的调用做去抖动，只画稳定下来的那个；并行调用只显示最新发出的一个，不在兄弟之间来回切换。上下文注入会停留片刻再让位给随后的思考，有新工具调用则立即切换。
- **时间轴**：头部列出本轮调用并始终停在最新一格，点击可回看，「回到最新」恢复跟随。
- **高度可拖动**：拖动面板上边缘即可调高或调低，面板越高显示的行数越多；双击上边缘恢复默认，聚焦后也可用上下方向键调整，高度会被记住。
- **分栏可拖动**：宽屏下，从任意实况面板拖动竖向分隔条，其他面板会沿用同一比例，刷新后也会保留。双击或按 Home 可恢复默认宽度。面板宽度不超过 540px 时隐藏左栏和分隔条，拉宽后恢复。
- **终端配色**：运行命令右上角提供“跟随、浅色、深色”三种模式。默认跟随 DSH 当前的实际明暗方案，也会继承 dsh-hanmo 注册的主题色。选择浅色或深色后只覆盖终端面板，并在此浏览器中记住；再次选择“跟随”即可恢复同步。
- **加载技能**：技能卡也保留左侧图标和状态栏；窄容器下与其他工具一样隐藏左栏、正文占满。
- **图片预览**：鼠标停在图片缩略图上，窗口正中显示放大的图片，鼠标移开立即消失。
- **不打扰**：可折叠，AI 回复结束后自动隐藏；在面板内滚动不会让对话流停止自动滚到底部。
- **有上限**：大文件、长日志、长回复只渲染固定片段（约 60 行 / 4000 字）并提示省略量，绝不整段生成成千上万个节点。
- **原生观感**：样式使用宿主主题变量，适配明暗主题，遵循 `prefers-reduced-motion` 与强制颜色模式；界面文案支持中英文。

## 安装

从 npm 安装（推荐）：

```sh
dsh plugin --profile web add dsh-toolcast
```

要固定版本就用 `dsh plugin --profile web add dsh-toolcast@1.4.0`。

或者从 GitHub 安装（固定到发布标签）：

```sh
dsh plugin --profile web add github:xiaonerner0821/dsh-toolcast#v1.4.0
```

也可以直接安装 [最新 Release](https://github.com/xiaonerner0821/dsh-toolcast/releases/latest) 附带的打包文件：

```sh
dsh plugin --profile web add https://github.com/xiaonerner0821/dsh-toolcast/releases/download/v1.4.0/dsh-toolcast-1.4.0.tgz
```

`web` 换成你的配置名。也可以在 Web 界面打开 **插件 → 添加插件**，填包名 `dsh-toolcast`、上面任一安装源，或选择本地目录。本插件没有依赖，也没有安装脚本。

需要 DSH `0.2.2-rc.5` 或更高版本。

## 限制

- DSH 在命令执行期间不推送标准输出，终端运行中显示计时与等待光标，命令结束后以打字效果回放输出。
- Diff 的行号相对于被替换片段，而非整个文件。
- DSH 会规范化图片附件，GIF 动图只保留静态首帧。
- 面板数据来自页面已加载的对话窗口。

## 实现方式

Toolcast 是纯客户端的 DSH 插件包：Host 半为空，浏览器半只在 `conversation.input.dock` 槽位注册一个条目，所有数据都来自 DSH 已增量维护的对话 Chat 快照；不订阅原始会话事件、不在自身组件外写 DOM、不加载其他插件的代码。折叠状态、面板高度与 Diff 布局存于 `localStorage`。

## 开发

无构建步骤、无依赖。

```sh
npm test          # 纯 Node 运行的逻辑测试
npm run check     # 语法检查
```

调试时把本地目录作为插件安装（**插件 → 添加插件 → 本地目录**），修改 `client.js` 后刷新页面即可。

## 许可证

[MIT](LICENSE)
