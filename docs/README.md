# Demo media

The MP4, GIF and panel screenshots for v1.3.0 are **browser captures of the release client rendering scripted example records**. The coupon project, tool outputs, search results and agent messages are demonstration data, not a recording of a user's session. The coupon card is generated locally and loaded through the same attachment interface as the image panel. The particle canvas, per-tool views, diff switch, terminal theme switch and image-hover overlay all come from the plugin itself.

- [Video](media/toolcast-demo.mp4): a continuous replay through 18 chapters, including the agent envelope, failure and completion badges.
- [README animation](media/toolcast.gif): a smaller looping encode of the same recording.
- [Panel screenshots](screenshots/): frames cropped from the browser; the hover screenshot includes the full preview overlay.
- [Icon proposals](icon-candidates/): historical project-brand artwork, not panel screenshots.

## Re-record

The recording utility is development-only; its dependencies are not included in the npm plugin. Install React 18, ReactDOM 18 and Playwright in a separate development directory, install Playwright's Chromium (or provide the `msedge` channel), and make FFmpeg available on `PATH`.

1. Set `TOOLCAST_CAPTURE_MODULES` to that directory's absolute `node_modules` path.
2. Set `TOOLCAST_THEME_STYLES` to the installed `@deepseek-ai/dsh-client-ui-theme/src/styles` directory. Optionally set `TOOLCAST_BROWSER_CHANNEL=msedge`.
3. From the repository root, run `node docs/record-demo.cjs`. This replaces the demo files under `docs/media` and `docs/screenshots`. Raw frames are kept in a fresh OS temporary directory; the command reports that directory and the SHA-256 of the captured client.

The recorder runs without model calls or external search. It advances the browser clock, captures the actual browser surface, checks that each scene has a formed, nonempty particle canvas, then encodes the frames with FFmpeg. No CSS overlays or particle drawing from the prototype are injected into the plugin.
