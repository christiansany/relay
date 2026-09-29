# Writing for relay.dev

relay.dev follows the structure, page templates and writing style of
[react.dev](https://react.dev). This guide is the short version; the
[style guide page](https://relay.dev/style-guide) renders every component.

## Sections

* **Learn** (`docs/learn`) introduces concepts step by step. Each page builds
  on the previous ones; no forward references to undefined terms.
* **Reference** (`docs/reference`) is organized by API and aims to be
  exhaustive. Corner cases skipped in Learn belong here.
* **Community** (`docs/community`) holds help, showcase, versions and
  contributor pages.

## Page templates

### Learn page

```mdx
---
id: fragments
title: Fragments
slug: /learn/fetching-data/fragments
description: ...
---

<Intro>
One to three sentences framing the problem, second person.
</Intro>

<YouWillLearn>
* How to declare a fragment
* How to read fragment data with [`useFragment`](/reference/react-relay/useFragment)
</YouWillLearn>

## Sentence-case section heading {#anchor}

Prose, then a runnable example:

<RelaySandbox name="fragments-basic" />

<Pitfall>…</Pitfall>
<Note>…</Note>
<DeepDive>
#### Question-phrased title {#anchor}
…
</DeepDive>

<Recap>
* Bullet summary of every big idea.
</Recap>

<Challenges>
#### Challenge title {#anchor}
…
<Hint>…</Hint>
<Solution>…</Solution>
</Challenges>
```

Chapter landing pages are `index.mdx` with an `<Intro>` and
`<YouWillLearn isChapter={true} />`.

### Reference page

```mdx
<Intro>
`useFragment` reads the data for a fragment.

```js
const data = useFragment(fragment, fragmentRef);
```
</Intro>

<InlineToc />

---

## Reference {#reference}

### `useFragment(fragment, fragmentRef)` {#usefragment}

Minimal example, then:

#### Parameters {#parameters}
#### Returns {#returns}
#### Caveats {#caveats}

---

## Usage {#usage}

### Task-phrased heading ("Reading fragment data in a component") {#…}

Prose + <RelaySandbox …/>. Use <Recipes> for parallel variants.

---

## Troubleshooting {#troubleshooting}

### First-person problem statements ("My fragment data is undefined") {#…}
```

## Components

| Component | Use for |
|---|---|
| `<Intro>` | Lead paragraph(s) directly after the title. |
| `<YouWillLearn>` / `isChapter` | Bullets of what the page teaches / chapter child cards. |
| `<Recap>` | End-of-page summary. |
| `<Note>` | Supplementary info that does not change what to do. |
| `<Pitfall>` | A common mistake. Action-relevant. |
| `<DeepDive>` | Optional, collapsible "why". Title is the first `####`. |
| `<Deprecated>`, `<Experimental>`, `<Canary>`, `<Wip>` | Status callouts. |
| `<Challenges>`, `<Hint>`, `<Solution>` | Exercises. Each `####` is one challenge. |
| `<Recipes>` + `<Solution />` | Parallel example variants as tabs. |
| `<RelaySandbox name="…">` | Runnable example from `website/examples/<name>` (or inline fences). |
| `<CodeStep step={n}>` + `[[n, line, "text"]]` fence meta | Link prose to code. |
| `<ConsoleBlock level="error">` | Reproduce a console message. |
| `<TerminalBlock>` | Shell commands. |
| `<PackageImport>` | Install + import side by side. |
| `<GraphQLBlock title>` | Schema / document snippets. |
| `<GeneratedFileNote>` | Explain `__generated__` artifacts. |
| `<Diagram name alt>`, `<Illustration>`, `<YouTubeIframe>` | Media. |
| `<LearnMore path>` | End-of-overview call to action. |
| `<Tag>`, `<ExperimentalBadge>` | Inline badges. |
| `<InlineToc />` | Inline outline on Reference pages. |

Docusaurus admonitions still work: `:::note`, `:::pitfall` (`:::caution`,
`:::warning`), `:::deprecated` (`:::danger`), `:::deepdive`, `:::wip`.

## Code

* Fence language `js` for JavaScript/JSX, `tsx` when types matter, `graphql`
  for schema and documents, `bash` for shell.
* Highlight lines with `{2}`, `{2-4}`, `{2-4,6}`; a `title="src/App.js"`
  shows a file tab.
* Prefer `const`; named `function` declarations for components; semicolons.
* Sample data uses the newsfeed domain: `Viewer`, `User`, `Story`,
  `Comment`, `Newsfeed`, connections named `friends` / `comments`.
  Components are named for what they do: `Story`, `LikeButton`,
  `FriendsList`, not `Foo` / `Example`.
* Every Relay API gets a link to its Reference page on first mention.

## Voice

Second person, present tense, imperative for instructions. Short paragraphs.
Bold the load-bearing fact in a caveat; italicize a term when defining it.
Capitalize Relay and React concepts (Fragment, Query, Store, Suspense).
Usage headings are verb phrases; Troubleshooting headings quote the reader's
symptom.

## Live examples

See `website/examples/README.md` for the example folder layout, the shared
schema and the `yarn examples:compile` / `yarn examples:verify` scripts.
