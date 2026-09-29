# relay.dev stylesheets

The site reproduces react.dev's design system on top of Docusaurus/Infima.
All values come from `.claude/plans/relay-docs-overhaul/research/02-*` and
`05-*` (live computed styles measured on react.dev).

| File | Purpose |
|---|---|
| `tokens.css` | Every design token as a `--rd-*` custom property (fonts, type scale, neutral + brand ramps, semantic colors, layout, surfaces) and the mapping onto Infima's `--ifm-*` variables. Light values on `:root`, dark overrides on `html[data-theme='dark']`. |
| `base.css` | Global element and Docusaurus-class styles: typography, markdown, navbar, sidebar, TOC, breadcrumbs, pagination, footer, code, admonitions, tabs, tables, search, blog. |
| `prismThemeLight.js` / `prismThemeDark.js` | Syntax-highlighting themes (react.dev CodeBlock colors). |
| `jsonSchema.css` | Styles for the generated compiler-config reference. |

Fonts are self-hosted through `@fontsource-variable/inter` (body/display;
Optimistic is Meta-proprietary and not licensed for relay.dev, see PLAN.md D6)
and `@fontsource/source-code-pro` (code). They are loaded via `customCss` in
`docusaurus.config.js`.

## Token cheat sheet

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--rd-color-primary` | `#23272F` | `#F6F7F9` | headings, strong |
| `--rd-color-secondary` | `#404756` | `#EBECF0` | body text |
| `--rd-color-tertiary` | `#5E687E` | `#99A1B3` | labels, section headers |
| `--rd-color-brand` | `#f26b00` | `#ff8c42` | logo, primary buttons |
| `--rd-color-link` | `#c25500` (AA on white) | `#ff8c42` | links, active nav/sidebar |
| `--rd-color-highlight` | `#fef0e6` | `rgba(242,107,0,.12)` | active pill backgrounds |
| `--rd-color-wash` | `#fff` | `#23272F` | page background |
| `--rd-color-card` | `#F6F7F9` | `#343A46` | cards, callouts (neutral) |
| `--rd-color-border` | `#EBECF0` | `#343A46` | hairlines |
| `--rd-color-code-bg` | `#fff` | `#16181D` | code cards |

Type: body 17px/30px, intro 20px/32.5px, h1 40/50, h2 28/40, h3 24/36,
h4 20/36, code 16/24, inline code `calc(1em - 10%)`.

Layout: nav 64px, sidebar 320px, TOC 320px (≥1536px), content 1280px,
prose measure 45rem, heading scroll margin 84px, cards 16px radius,
buttons/pills 9999px radius.

Component CSS lives next to the component as a CSS module and only uses
tokens; never hard-code a color outside `tokens.css`.
