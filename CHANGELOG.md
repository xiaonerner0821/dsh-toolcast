# Changelog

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
