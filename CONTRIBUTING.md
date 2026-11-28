# Contributing

Thanks for your interest in dsh-toolcast.

## Setup

There is no build step and no dependency. Clone the repository, then install the checkout directory into DeepSeek Harness from **Plugins → Add plugin → local directory**. After editing `client.js`, refresh the page.

## Before opening a pull request

```sh
npm run check
npm test
```

- Keep styles on the host theme tokens (`--dsw-alias-*`, `--shiki-token-*`); literal colors are for artwork only.
- Do not import DSH client packages as modules; React is the only runtime module the plugin uses.
- Keep every panel bounded: render a fixed slice of large text, never the whole result.
- Add a test in `test/logic.test.cjs` when you change how the newest activity is chosen or how text is sliced.
- Put user-visible text in both the `ZH` and `EN` dictionaries in `client.js`.

## Adding a panel for a new tool

1. Map the tool name to a family in `familyOf()` (view, icon, title key, accent).
2. Add its title to both dictionaries as `n.<tool>`.
3. If no existing view fits, add a view component and a case in `Stage()`.

## Reporting a problem

Open an issue with your DSH version, the tool call that rendered incorrectly, and a screenshot if you can.
