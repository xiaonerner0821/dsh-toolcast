<p align="center"><img src="icon.svg" alt="" width="88"></p>

# dsh-toolcast

[中文](README.zh-CN.md) · English

**Watch your AI work, one tool call at a time.** dsh-toolcast is a DeepSeek Harness (DSH) plugin that places a live panel above the composer while the agent runs. The panel always follows the newest activity and draws each kind of tool call the way you would picture it.

<p align="center"><img src="docs/media/toolcast.gif" alt="Toolcast changes the particle icon in the left rail as the active tool or agent status changes" width="760"></p>

<p align="center"><a href="docs/media/toolcast-demo.mp4">▶ Watch the panel demo (MP4)</a></p>

## A panel for every tool

| Terminal | Git diff (unified / split) |
|---|---|
| ![Terminal panel](docs/screenshots/terminal.png) | ![Diff panel](docs/screenshots/diff.png) |
| **Code editor** | **Thinking** |
| ![Editor panel](docs/screenshots/editor.png) | ![Thinking panel](docs/screenshots/think.png) |
| **Search** | **Web search** |
| ![Search panel](docs/screenshots/search.png) | ![Web search panel](docs/screenshots/web-search.png) |
| **Image (hover to enlarge)** | **Subagent** |
| ![Image panel with hover preview](docs/screenshots/image-hover.png) | ![Subagent panel](docs/screenshots/subagent.png) |
| **Context injection** | **Todos** |
| ![Context injection panel](docs/screenshots/context.png) | ![Todo panel](docs/screenshots/todo.png) |
| **Incoming agent message** | **Failed agent review** |
| ![Envelope on the particle rail](docs/screenshots/agent-incoming.png) | ![Failure cross on the particle rail](docs/screenshots/agent-failed.png) |

The [media notes](docs/README.md) describe how the panels were captured. The demo uses the Chinese UI.

The left rail follows the active tool with a short, direct particle transition. Look for the envelope when a message arrives, the green check when an agent finishes, and the red cross on failure. Terminal particles use the terminal's own palette even when it differs from the surrounding DSH theme.

## Tool calls covered

| Tool call | Panel |
|---|---|
| Run a command (`pwsh`, `bash`, `terminal_send`) | Terminal: prompt and highlighted command on top, output and exit code below |
| Terminals and background jobs (`terminal_*`, `job_*`) | Terminal: `❯ tool --args` and the returned text |
| Write (`write`) | Code editor: tab, line numbers, syntax highlighting, tailing the newest lines with a caret |
| Edit (`edit`, `apply_patch`) | Git diff: line and in-line changes, `+`/`−` stats, unified or split layout |
| Thinking / writing the reply | Animated brain (or quill) with the newest few lines |
| Read (`read`) / view image (`read_image`) | Read-only editor / image frame with the real thumbnail, hover to enlarge, size and palette |
| Search (`grep`, `glob`, `lsp`, `session_search`) | Search bar with results and highlighted matches |
| Web (`web_search`, `web_fetch`, MCP search tools) | Browser: address bar and result cards or page text |
| Agent communication (`subagent`, `subagent_fork`, `send_message`, `wait_agent`) | Agent status on the left; task, outgoing message, or recent incoming messages from this turn on the right. Delivery receipts are separate from replies; incoming messages have their own timeline ticks. |
| A background subagent finishes | DSH's completion notice and any included final answer, not the child's private reasoning or full transcript. |
| Context injection (instruction files, skill catalog, a loaded skill, recalled sessions, runtime snapshots, notices, tool changes) | Inbound-documents panel: one card per injected item with its kind, source and a bounded preview; a turn's opening batch is one panel |
| Todos (`todo_write`) | Progress ring and checklist |
| UI and scripts (`a2ui_render`, `render_ui`, `workflow`, `cordis_run`) | Editor streaming the program being written |
| Deliverables (`present`) | File cards |
| Everything else (goals, schedules, skills, plugins, memory, MCP, runtime inspection…) | Inspector card: icon, primary value, argument chips, result with JSON pretty-printing |

Questions to the user (`ask_user_question`, `a2ui_ask`) keep DSH's own panel; Toolcast steps aside while one is pending.

## Behavior

- **Follows the newest activity.** Bursts of short calls are debounced so only the call that stays newest is drawn; parallel calls show their newest member instead of flipping between siblings. A context injection holds the stage for a moment before the thinking it feeds, and a tool call takes over at once.
- **Timeline.** The header lists this turn's calls and stays scrolled to the newest. Click a tick to revisit a call, **Follow latest** to resume.
- **Resizable.** Drag the panel's top edge to make it taller or shorter; the panes show more lines as it grows. Double-click the edge to restore the default, or focus it and use the arrow keys. The height is remembered.
- **Adjustable split.** Drag the divider in any wide panel. All panels share the same proportion, including after a refresh. Double-click or press Home to restore the default width. At a panel width of 540px or less, the rail and divider hide until there is room again.
- **Terminal theme.** The command toolbar offers Follow, Light and Dark. Follow is the default, tracks DSH's resolved visual color scheme, and inherits colors registered by dsh-hanmo. Light or Dark overrides only the terminal panel and is remembered in this browser; choose Follow again to resume synchronization.
- **Loaded skills.** Skill cards keep the same left icon/status rail as other tool cards, and hide it at the narrow container breakpoint so the content can use the full width.
- **Image preview.** Hover an image thumbnail to see it enlarged in the middle of the window; it closes as soon as the pointer leaves.
- **Stays out of the way.** The panel is collapsible, hides when the reply finishes, and never makes the transcript stop following its newest message when you scroll inside a panel.
- **Bounded.** Large files, logs and replies render a fixed slice (about 60 lines / 4000 characters) with a note of what is hidden, so a huge result never becomes thousands of DOM rows.
- **Native look.** Styles use the host theme tokens, follow light and dark themes, and respect `prefers-reduced-motion` and forced colors. UI text is localized (Chinese and English).

## Install

From npm (recommended):

```sh
dsh plugin --profile web add dsh-toolcast
```

Pin a version instead with `dsh plugin --profile web add dsh-toolcast@1.4.0`.

From GitHub (pinned to the release tag):

```sh
dsh plugin --profile web add github:xiaonerner0821/dsh-toolcast#v1.4.0
```

Or download `dsh-toolcast-1.4.0.tgz` from the [latest release](https://github.com/xiaonerner0821/dsh-toolcast/releases/latest) and install the file:

```sh
dsh plugin --profile web add https://github.com/xiaonerner0821/dsh-toolcast/releases/download/v1.4.0/dsh-toolcast-1.4.0.tgz
```

Replace `web` with your profile name. In the Web UI you can also open **Plugins → Add plugin** and enter the package name `dsh-toolcast`, either spec above, or a local checkout directory. The package has no dependencies and no install scripts.

Requires DSH `0.2.2-rc.5` or newer.

## Limitations

- DSH does not stream a command's standard output while it runs, so the terminal shows a timer and a waiting cursor and replays the output with a typing effect when the command finishes.
- Diff line numbers are relative to the replaced snippet, not the whole file.
- DSH normalizes image attachments; an animated GIF arrives as a still first frame.
- The panel reads the conversation window the page has loaded.

## How it works

Toolcast is a client-only DSH bundle. The Host half is empty; the browser half registers one entry in the `conversation.input.dock` slot and derives everything from the Conversation's Chat snapshot that DSH already maintains incrementally. It does not subscribe to raw session events, write DOM outside its component, or load other plugins' code. Collapse state, panel height and diff layout are kept in `localStorage`.

## Development

No build step and no dependencies.

```sh
npm test          # pure-logic tests in plain Node
npm run check     # syntax check
```

To try a change, install your checkout directory as a plugin (**Plugins → Add plugin → local directory**) and refresh the page after editing `client.js`.

## License

[MIT](LICENSE)
