# relay.dev

The Relay website: Docusaurus 3 with a theme modelled on
[react.dev](https://react.dev).

## Run it locally

```sh
git clone https://github.com/facebook/relay.git
cd relay/website
yarn
yarn start          # http://localhost:3000
```

`yarn build` produces the static site in `build/`; `yarn serve` serves it.

## Where things live

| Path | What |
|---|---|
| `docs/**` | Documentation (`/docs/...`) |
| `sidebars.js` | The docs sidebar |
| `examples/` | Runnable examples embedded with `<RelaySandbox name="..."/>` — see `examples/README.md` |
| `src/components/mdx/` | MDX component library (Intro, YouWillLearn, Recap, DeepDive, Pitfall, Note, Challenges, Recipes, CodeStep, ConsoleBlock, TerminalBlock, RelaySandbox, …) |
| `src/theme/` | Swizzled Docusaurus theme components (navbar, sidebar badges, TOC, page heading with "Copy page", CodeBlock with CodeStep, callout admonitions, 404) |
| `src/css/` | Design tokens (`tokens.css`), global styles (`base.css`), Prism themes — see `src/css/README.md` |
| `src/components/home/` | Homepage |
| `src/pages/` | Standalone pages: Help, Users, Versions, Compiler Explorer |
| `src/compiler-explorer/`, `src/pages/compiler-explorer.js` | The Compiler Explorer (WASM build of the compiler) |
| `plugins/` | `relay-examples` (packages examples), `raw-markdown` (`<page>.md` + `llms.txt`), `remark-strip-fb-only`, `webpack-alias` (compiler config schema) |
| `scripts/` | Generators and checks (below) |
| `versioned_docs/`, `versioned_sidebars/`, `versions.json` | Snapshots of released versions, served at `/docs/<version>/...` |
| `blog/` | Blog posts (`/blog/YYYY/MM/DD/slug`) |
| `e2e/` | Playwright smoke tests (`yarn test:e2e` against a served build) |

## Scripts

| Command | Purpose |
|---|---|
| `yarn gen:reference` | Regenerate the feature-flag table from `RelayFeatureFlags.js` |
| `yarn gen:directives` | Regenerate the directives index from the compiler's directive definitions and check every directive has a page |
| `yarn examples:compile` | Run `relay-compiler` for the runnable examples |
| `yarn examples:verify` | Artifacts fresh + type-check + execute every operation against the in-browser server |
| `yarn test:e2e` | Playwright smoke screenshots (needs `@playwright/test` installed) |

CI (`.github/workflows/docusaurus.yml`) runs the generators, the example
checks and the build on pull requests and deploys `main` to GitHub Pages.

## Versions

`/docs/` serves the latest release (`versions.json[0]`); the current
sources are at `/docs/next/`. Cut a snapshot after a release with
`yarn version <x.y.z>` (Docusaurus `docs:version`).

## Meta-internal build

The site is built in two flavors by `docusaurus-plugin-internaldocs-fb`:
external (this repo, `FB_INTERNAL` unset) and internal (`FB_INTERNAL=1`,
in fbsource, which adds the `docs/**/fb/` pages). Internal-only sidebar
entries are wrapped in `fbContent({internal: [...]})` in `sidebars.js`;
`<FbInternalOnly>` / `<OssOnly>` and `// @fb-only`
markers in MDX work as before. To test the internal flavor locally:

```sh
FB_INTERNAL=1 yarn build
```

(The `fb/` pages are not in this repository, so the internal build only
succeeds in fbsource.)
