# Runnable examples

Every folder in `website/examples/` (except `_shared`) is one runnable
example embedded in the docs with `<RelaySandbox name="<folder>" />`.

## Layout

```
examples/
  _shared/                shared, hidden files injected into every sandbox
    schema.graphql        the newsfeed schema (Viewer, User, Story, Comment)
    server.js             in-browser GraphQL server (graphql-js + in-memory data)
    relay-environment.ts  Environment whose Network calls server.js
    relay-shim.ts         makes graphql`...` resolve to compiled artifacts
    index.tsx             Sandpack entry: provider + Suspense + <App />
    styles.css
  relay.config.js         compiler config (language: typescript)
  <name>/
    App.tsx               the visible entry component (tab shown by default)
    *.tsx                 other components (visible tabs)
    __generated__/        compiler output, committed (hidden tabs)
    example.json          optional: {"title", "active", "hidden": [...], "description"}
```

Authoring rules:

* Operation and fragment names must be unique across all examples. Prefix
  them with the example's PascalCase name: `QueryBasicAppQuery`,
  `FragmentsBasicStory_story`.
* Use the shared schema; extend `_shared/schema.graphql` only when several
  examples need the field.
* Keep examples minimal: one concept per example, named components
  (`Story`, `LikeButton`, `FriendsList`).
* Editing GraphQL inside `graphql\`\`` is not live in the sandbox (the
  compiler is not in the browser); editing TypeScript/JSX is.

## Scripts (run from `website/`)

* `yarn examples:compile` — runs `relay-compiler` and regenerates
  `__generated__/` folders plus each example's `__generated__/index.ts`.
* `yarn examples:verify` — fails if artifacts are stale, type-checks every
  example with `tsc`, and executes every compiled operation against the
  in-browser server. CI runs this.
