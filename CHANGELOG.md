# Changelog

## 1.4.5 — 2026-12-30

- DSH 0.4: running tool calls and the streaming reply are now read from the Chat snapshot's own nodes (`tool-call` with an unsettled root and a running `assistant-step`). The old `chat.legacy` record no longer exists there; older DSH snapshots that still provide it keep working.

## 1.4.4 — 2026-12-23

- The waiting-agent (`wait_agent`) panel no longer shows two icons at once. When the wait finished, React rewrote the native `AgentGlyph`'s class name and dropped the `tlv-particle-native` class that hid it, so the old glyph reappeared beside the particle drawing. The particle rail now also marks the native icon with its own `data-particle-native` attribute (which React does not overwrite) and the stylesheet hides either form; the fallback clears both.

## 1.4.3 — 2026-12-21

- The full file path in the diff (edit / apply_patch) and read panels no longer wraps onto extra lines. It now takes the whole width of the header on its own row, and when the path is still longer than the panel it stays on one line and scrolls sideways. Other panels were checked and keep their single-line, ellipsis-truncated path style.

## 1.4.2 — 2026-12-21

- Fix the blank strip above the composer still showing after a turn: DSH can write the transcript's turn room after the panel has already gone and the fold it belongs to can still be running. The panel now watches the spacer (and the fold state) for a few seconds after it closes and releases the room again on each write, instead of only checking at four fixed moments.

## 1.4.1 — 2026-12-17

- When a turn ends, the transcript no longer keeps the blank strip the tool panel needed while the composer was taller: the leftover turn room is given back as soon as the panel closes, provided the reader is still at the tail.

## 1.4.0 — 2026-12-11

- The command panel now has Follow, Light and Dark modes. Follow tracks DSH's resolved visual color scheme and inherits colors registered by dsh-hanmo, including custom visual variants whose content tone differs from their semantic light/dark scheme.
- Explicit Light and Dark choices apply local terminal colors consistently across DSH and dsh-hanmo themes. Choosing Follow clears the local override and resumes synchronization.
- A follow-up turn now shows the waiting state in its first rendered frame after the previous turn closes, without flashing the previous tool panel or timeline.

## 1.3.0 — 2026-12-09

- Particle icons appear on the first paint. When switching tools, the previous particle frame stays visible while the next shape is matched.

- The left rail uses dense, fine particles that travel directly to the next activity's icon. After each transition, individual parts move: the stop square pulses, the MCP pins retract, and a signal travels between workflow nodes.
- Incoming agent messages, completions and failures have distinct envelope, check and cross badges. Particle colors follow the surface behind the icon, including a terminal set to the opposite theme from DSH.
- Read and diff panels use matching file tabs. A bare filename appears only once in the panel toolbar; paths with directories remain available in full.
- Re-recorded the README video, GIF and panel screenshots with this release.

## 1.2.7 — 2026-12-07

- The read panel now shows the complete file path instead of dropping leading directories after 70 characters. Paths wrap when space is tight; very long paths scroll within the header so the file contents stay visible.

## 1.2.6 — 2026-12-07

- The Unified/Split diff control now has layout icons. Both the diff and terminal theme controls slide the selection highlight and briefly fade in the new content. With reduced motion enabled, they switch immediately.
- The dark terminal's selected mode uses a contrasting fill instead of a pale outline. Keyboard focus remains visible in Firefox and Edge.

## 1.2.5 — 2026-12-07

- The read-file panel now uses the Lucide `file-text` icon, adapted to the plugin's 16px line-icon grid. Other panel icons are unchanged.
- A follow-up turn's waiting panel snaps in immediately instead of passing through the previous turn's last tool panel. Real tool changes keep the existing burst debounce.

## 1.2.3 — 2026-12-06

- Shared, persistent left/right split across every live panel, with a draggable divider, keyboard adjustment, reset gesture and a narrow-container single-column fallback. The divider stays available when the active tool changes.
- Tool cards, skills, terminal, read, editor, Diff, context and agent states use the same two-column geometry where applicable; the skill panel keeps its left rail.
- The command panel has direct Light/Dark buttons instead of a dropdown, with a per-browser choice and DSH appearance as the first-visit default.
- Added focused rail motion for tool icons while preserving the established thinking, context, agent-message, completion and Diff treatments. Reduced motion disables the new loops.
- Read results distinguish the returned range, the number of lines returned and the file's total line count; byte-capped output leaves the file total unknown instead of guessing.
- Diff split placeholders now continue as full-height contiguous blocks, keeping stripes aligned with wrapped content.

## 1.2.2

Documentation only: the install section now leads with `dsh plugin --profile web add dsh-toolcast` from npm; the GitHub and tarball options remain as alternatives.

## 1.2.1 — 2026-12-02

- Monospace panes (terminal, editor, diff, search) follow DSH's code font setting and fall back to a proper Chinese UI font. Chinese text no longer falls through to the thin system SimSun on Windows.
- Durations round once before splitting into minutes and seconds, so a running timer goes from 5m59s straight to 6m00s instead of showing 5m60s first.

## 1.2.0 — 2026-11-30

- The panel height can be dragged from its top edge; panes show more lines as it grows. Double-click the edge to reset, or use the arrow keys when it has focus. The height is remembered per browser and clamped to the window.
- Hovering an image thumbnail shows a large, centered preview with the file name and size. It closes when the pointer leaves the thumbnail, the page scrolls, the window loses focus or Escape is pressed.
- Image thumbnails load reliably: the conversation service is resolved when needed instead of when the plugin starts, and a failed load is retried.
- The status icon no longer shows a green dot when a call completes; failures keep their red dot.
- Web fetch URLs with non-ASCII paths or queries are shown decoded, including while the URL is still streaming in.
- README media are now recorded in a real browser during a real agent run.

## 1.1.0 — 2026-11-28

- Context injection panel. Non-user context the model receives this turn — instruction files, the skill catalog, a loaded skill, recalled sessions, runtime snapshots, notices, relayed messages and tool changes — is shown as one card per item with its kind, source and a bounded preview. Items written together, such as a turn's opening batch, form one panel and one timeline tick.
- A context injection holds the stage briefly before the thinking it feeds; a tool call takes over at once. Context recorded outside the current turn is not shown.

## 1.0.0 — 2026-11-28

First public release.

- Live panel above the composer that follows the newest tool call or thought, hides when the reply finishes, and can be collapsed.
- Dedicated panels: terminal, code editor, Git diff (unified / split), thinking brain, read-only editor, image frame with hover zoom and palette, search, browser, subagent thread and completion card, todo checklist, UI and script editor, file cards, and an inspector card for every other tool.
- Debounced switching for bursts of short calls; parallel calls show their newest member.
- Questions to the user keep DSH's native panel.
- Timeline of this turn's calls that stays scrolled to the newest, with click-to-revisit.
- Scrolling inside a panel no longer stops the transcript from following its newest message.
- Bounded rendering for large files, logs and replies.
- Chinese and English UI text; light and dark themes; reduced-motion and forced-colors support.
- The placeholder shown between sending a message and the first streamed token is a distinct "Waiting" state, no longer drawn as thinking.
- Live accents (spinners, the thinking brain, carets, the active tab) use a fixed blue instead of the host brand color, which is black in DSH's light theme and turned them gray.
- Project icon: stacked panels (subagent, diff, terminal).
