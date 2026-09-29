/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

'use strict';

// One-shot generator for chapter landing pages and reference stubs that
// did not exist before the overhaul. Only writes files that are missing.

const fs = require('fs');
const path = require('path');
const DOCS = path.resolve(__dirname, '..', 'docs');

function write(rel, content) {
  const abs = path.join(DOCS, rel);
  if (fs.existsSync(abs)) {
    console.log(`exists  ${rel}`);
    return;
  }
  fs.mkdirSync(path.dirname(abs), {recursive: true});
  fs.writeFileSync(abs, content);
  console.log(`created ${rel}`);
}

function fm(obj) {
  const lines = ['---'];
  Object.entries(obj).forEach(([k, v]) => {
    if (v == null) return;
    if (typeof v === 'object' && !Array.isArray(v)) {
      lines.push(`${k}:`);
      Object.entries(v).forEach(([kk, vv]) => lines.push(`  ${kk}: ${vv}`));
    } else {
      lines.push(`${k}: ${JSON.stringify(v)}`);
    }
  });
  lines.push('---', '');
  return lines.join('\n');
}

function chapterPage({rel, id, title, slug, description, intro, tag}) {
  const custom = tag ? {sidebar_custom_props: {tag}} : {};
  write(
    rel,
    fm({id, title, slug, description, sidebar_label: title, ...custom}) +
      `
<Intro>

${intro}

</Intro>

<YouWillLearn isChapter={true} />
`,
  );
}

// ---- Learn chapters ---------------------------------------------------------
chapterPage({
  rel: 'learn/setup/index.mdx',
  id: 'index',
  title: 'Setup',
  slug: '/learn/setup',
  description: 'Configure your editor, type system, linter and DevTools for Relay.',
  intro: 'Relay works best with a little tooling around it: editor integration for GraphQL, generated types, lint rules that catch mistakes at authoring time, and DevTools for inspecting the store.',
});
chapterPage({
  rel: 'learn/fetching-data/index.mdx',
  id: 'index',
  title: 'Fetching Data',
  slug: '/learn/fetching-data',
  description: 'How Relay fetches data: the environment, queries, fragments, variables, loading and error states.',
  intro: 'Relay fetches data with GraphQL queries and lets each component declare the data it needs with fragments. This chapter explains the moving parts: the Relay Environment, queries, fragments, variables, and how loading and error states are expressed with Suspense and error boundaries.',
});
chapterPage({
  rel: 'learn/lists-and-pagination/index.mdx',
  id: 'index',
  title: 'Lists and Pagination',
  slug: '/learn/lists-and-pagination',
  description: 'Rendering connections and paginating through lists with Relay.',
  intro: 'Most apps render lists that are too large to fetch at once. Relay uses the GraphQL Connection specification to model lists and gives you hooks that page through them incrementally.',
});
chapterPage({
  rel: 'learn/refetching/index.mdx',
  id: 'index',
  title: 'Refetching and Refreshing',
  slug: '/learn/refetching',
  description: 'Refreshing queries with the latest data and refetching fragments with different variables.',
  intro: 'After the initial render you often need fresh data, or the same fragment with different variables. This chapter covers the patterns for refreshing and refetching.',
});
chapterPage({
  rel: 'learn/client-data/index.mdx',
  id: 'index',
  title: 'Client Data and Resolvers',
  slug: '/learn/client-data',
  description: 'Model client-only state and derived data in the graph with client schema extensions and Relay Resolvers.',
  intro: 'Not all data comes from the server. Client schema extensions and Relay Resolvers let you add client-only fields and types to the graph so components can read them with the same fragments they use for server data.',
  tag: 'intermediate',
});
chapterPage({
  rel: 'learn/errors-and-nullability/index.mdx',
  id: 'index',
  title: 'Errors and Nullability',
  slug: '/learn/errors-and-nullability',
  description: 'Handle null fields and field errors declaratively with @required, @catch and @throwOnFieldError.',
  intro: 'GraphQL fields are nullable by default and can carry errors. Relay gives you directives to say what should happen when a field is missing or errored, so components stay simple and type-safe.',
  tag: 'intermediate',
});
chapterPage({
  rel: 'learn/advanced/index.mdx',
  id: 'index',
  title: 'Advanced Patterns',
  slug: '/learn/advanced',
  description: 'Fragment aliasing, data-driven dependencies, persisted queries, custom network layers and server requirements.',
  intro: 'These pages cover patterns you reach for once an app grows: aliasing fragments, code-splitting with data-driven dependencies, persisted queries, custom network layers and what Relay expects from a GraphQL server.',
  tag: 'advanced',
});
chapterPage({
  rel: 'learn/testing/index.mdx',
  id: 'index',
  title: 'Testing',
  slug: '/learn/testing',
  description: 'Test Relay components with mock environments and generated payloads.',
  intro: 'Relay ships test utilities that let you render components against a mock environment and generate realistic payloads from your schema.',
});
chapterPage({
  rel: 'learn/debugging/index.mdx',
  id: 'index',
  title: 'Debugging',
  slug: '/learn/debugging',
  description: 'Common runtime and compiler errors, and how to diagnose them.',
  intro: 'When something looks wrong, it is usually one of a handful of causes: a field is unexpectedly null, the compiler rejects a document, or the store contains inconsistent records. These pages walk through each.',
});
chapterPage({
  rel: 'learn/under-the-hood/index.mdx',
  id: 'index',
  title: 'Under the Hood',
  slug: '/learn/under-the-hood',
  description: 'How the Relay compiler and runtime work internally.',
  intro: 'You do not need to know how Relay is built to use it, but understanding the compiler pipeline and the normalized store explains many of its design decisions.',
  tag: 'advanced',
});
chapterPage({
  rel: 'learn/misc/index.mdx',
  id: 'index',
  title: 'Misc',
  slug: '/learn/misc',
  description: 'Pages that have not yet found their final home in the new docs structure.',
  intro: 'These pages were migrated from the previous docs but do not yet have a confirmed home in the new structure. They will be re-homed or merged before the overhaul launches.',
});

// ---- Reference overview / stub pages ----------------------------------------
write(
  'reference/react-relay/index.mdx',
  fm({id: 'index', title: 'react-relay', slug: '/reference/react-relay', sidebar_label: 'Overview', description: 'API reference for the react-relay package: hooks, components and APIs.'}) +
    `
<Intro>

The \`react-relay\` package contains the React bindings for Relay: hooks for reading and fetching data, components for providing the environment, and APIs for loading queries ahead of render.

</Intro>

## Hooks {#hooks}

* [\`useFragment\`](/reference/react-relay/useFragment) reads the data for a fragment.
* [\`useLazyLoadQuery\`](/reference/react-relay/useLazyLoadQuery) fetches a query during render.
* [\`usePreloadedQuery\`](/reference/react-relay/usePreloadedQuery) reads a query that was loaded with \`loadQuery\` or \`useQueryLoader\`.
* [\`useQueryLoader\`](/reference/react-relay/useQueryLoader) loads a query in response to an event.
* [\`useClientQuery\`](/reference/react-relay/useClientQuery) reads a client-only query.
* [\`useRefetchableFragment\`](/reference/react-relay/useRefetchableFragment) reads a fragment that can be refetched with new variables.
* [\`usePaginationFragment\`](/reference/react-relay/usePaginationFragment) reads a connection fragment and paginates it.
* [\`usePrefetchableForwardPaginationFragment\`](/reference/react-relay/usePrefetchableForwardPaginationFragment) paginates forward while prefetching the next page.
* [\`useMutation\`](/reference/react-relay/useMutation) executes a mutation.
* [\`useSubscription\`](/reference/react-relay/useSubscription) subscribes to a GraphQL subscription.
* [\`useRelayEnvironment\`](/reference/react-relay/useRelayEnvironment) reads the current Relay environment.
* [\`useEntryPointLoader\`](/reference/react-relay/useEntryPointLoader) loads an EntryPoint in response to an event.

## Components {#components}

* [\`<RelayEnvironmentProvider>\`](/reference/react-relay/RelayEnvironmentProvider) provides an environment to the tree below it.
* [\`<EntryPointContainer>\`](/reference/react-relay/EntryPointContainer) renders a loaded EntryPoint.

## APIs {#apis}

* [\`loadQuery\`](/reference/react-relay/loadQuery) starts fetching a query outside of React.
* [\`loadEntryPoint\`](/reference/react-relay/loadEntryPoint) starts loading an EntryPoint outside of React.
`,
);

write(
  'reference/relay-runtime/index.mdx',
  fm({id: 'index', title: 'relay-runtime', slug: '/reference/relay-runtime', sidebar_label: 'Overview', description: 'API reference for the relay-runtime package: Environment, Store, Network and imperative APIs.'}) +
    `
<Intro>

The \`relay-runtime\` package is the framework-agnostic core of Relay: the normalized \`Store\`, the \`Network\` layer, the \`Environment\` that ties them together, and imperative APIs for fetching and updating data outside of React.

</Intro>

## Core {#core}

* [\`Environment\`](/reference/relay-runtime/Environment) combines a Store and a Network.
* [\`Store\`](/reference/relay-runtime/Store) holds normalized records and exposes update APIs.
* [\`Network\`](/reference/relay-runtime/Network) describes how requests reach your GraphQL server.

## Imperative APIs {#imperative-apis}

* [\`commitMutation\`](/reference/relay-runtime/commitMutation)
* [\`commitLocalUpdate\`](/reference/relay-runtime/commitLocalUpdate)
* [\`fetchQuery\`](/reference/relay-runtime/fetchQuery)
* [\`requestSubscription\`](/reference/relay-runtime/requestSubscription)
* [\`observeFragment\`](/reference/relay-runtime/observeFragment)
* [\`waitForFragmentData\`](/reference/relay-runtime/waitForFragmentData)

## Configuration {#configuration}

* [Runtime configuration](/reference/relay-runtime/configuration) (feature flags)
* [Field logger](/reference/relay-runtime/field-logger)

## Types {#types}

[\`CacheConfig\`](/reference/relay-runtime/types/CacheConfig) · [\`Disposable\`](/reference/relay-runtime/types/Disposable) · [\`MutationConfig\`](/reference/relay-runtime/types/MutationConfig) · [\`GraphQLSubscriptionConfig\`](/reference/relay-runtime/types/GraphQLSubscriptionConfig) · [\`SelectorStoreUpdater\`](/reference/relay-runtime/types/SelectorStoreUpdater) · [\`UploadableMap\`](/reference/relay-runtime/types/UploadableMap)
`,
);

// Type pages wrapping the partials
['CacheConfig', 'Disposable', 'MutationConfig', 'GraphQLSubscriptionConfig', 'SelectorStoreUpdater', 'UploadableMap'].forEach(name => {
  write(
    `reference/relay-runtime/types/${name}.mdx`,
    fm({id: name, title: name, slug: `/reference/relay-runtime/types/${name}`, sidebar_label: name, description: `Type reference for ${name} in relay-runtime.`}) +
      `
import ${name} from './_${name}.mdx';

<Intro>

Type reference for \`${name}\`.

</Intro>

<${name} />
`,
  );
});

write(
  'reference/relay-runtime/Network.mdx',
  fm({id: 'Network', title: 'Network', slug: '/reference/relay-runtime/Network', sidebar_label: 'Network', description: 'API reference for Network.create, the function that tells Relay how to send requests to your GraphQL server.'}) +
    `
<Intro>

\`Network.create\` builds the network layer of a Relay [\`Environment\`](/reference/relay-runtime/Environment): a function that sends a GraphQL request and returns its response.

\`\`\`js
const network = Network.create(fetchFn, subscribeFn);
\`\`\`

</Intro>

<Wip />

<InlineToc />

---

## Reference {#reference}

### \`Network.create(fetchFn, subscribeFn?)\` {#network-create}

Creates a \`Network\` to pass to \`new Environment({network, store})\`.

\`\`\`js
import {Environment, Network, RecordSource, Store} from 'relay-runtime';

function fetchFn(request, variables) {
  return fetch('/graphql', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({query: request.text, variables}),
  }).then(response => response.json());
}

const environment = new Environment({
  network: Network.create(fetchFn),
  store: new Store(new RecordSource()),
});
\`\`\`

#### Parameters {#parameters}

* \`fetchFn(request, variables, cacheConfig, uploadables)\`: called for every query and mutation. \`request\` is the compiled \`RequestParameters\` (\`request.text\` holds the query text, \`request.id\` the persisted id). Return a Promise resolving to the GraphQL response, an [\`Observable\`](/learn/advanced/network-layer), or a value implementing the Observable protocol for streamed responses (\`@defer\`/\`@stream\`).
* **optional** \`subscribeFn(request, variables, cacheConfig)\`: called for subscriptions. Must return an Observable that emits GraphQL responses.

#### Returns {#returns}

A \`Network\` object with an \`execute\` method used by the Environment.

#### Caveats {#caveats}

* The response must follow the GraphQL spec: \`{data, errors, extensions}\`.
* Requests are not cached by the network layer; see [fetch policies](/learn/caching/fetch-policies) and the [query response cache](/learn/advanced/network-layer) for caching strategies.

---

## Usage {#usage}

See [Custom Network Layer](/learn/advanced/network-layer) for a full walkthrough, including persisted queries, authentication headers and subscriptions over WebSockets.
`,
);

write(
  'reference/relay-runtime/commitLocalUpdate.mdx',
  fm({id: 'commitLocalUpdate', title: 'commitLocalUpdate', slug: '/reference/relay-runtime/commitLocalUpdate', sidebar_label: 'commitLocalUpdate', description: 'API reference for commitLocalUpdate, which imperatively updates records in the Relay store without a mutation.'}) +
    `
<Intro>

\`commitLocalUpdate\` lets you imperatively modify data in the Relay store without sending a mutation to the server.

\`\`\`js
commitLocalUpdate(environment, store => {
  // read and write records
});
\`\`\`

</Intro>

<Wip />

<InlineToc />

---

## Reference {#reference}

### \`commitLocalUpdate(environment, updater)\` {#commitlocalupdate}

\`\`\`js
import {commitLocalUpdate} from 'relay-runtime';

commitLocalUpdate(environment, store => {
  const user = store.get(userId);
  user?.setValue(true, 'is_selected');
});
\`\`\`

#### Parameters {#parameters}

* \`environment\`: the Relay [\`Environment\`](/reference/relay-runtime/Environment) whose store should be updated.
* \`updater(store)\`: a function that receives a [\`RecordSourceSelectorProxy\`](/reference/relay-runtime/Store#recordsourceselectorproxy) and mutates records on it. Components reading the affected records re-render.

#### Returns {#returns}

Nothing.

#### Caveats {#caveats}

* Updates are not sent to the server and are lost when the store is garbage-collected unless the data is retained by a query.
* Prefer [Relay Resolvers](/learn/client-data/resolvers) or [client schema extensions](/learn/client-data/client-schema-extensions) for modelling client state.

---

## Usage {#usage}

See [Local Data Updates](/learn/updating-data/local-data-updates) and [Imperatively Modifying Store Data](/learn/updating-data/imperatively-modifying-store-data).
`,
);

// relay-compiler section
write(
  'reference/relay-compiler/index.mdx',
  fm({id: 'index', title: 'relay-compiler', slug: '/reference/relay-compiler', sidebar_label: 'Overview', description: 'Reference for the Relay compiler CLI, configuration, Babel plugin and ESLint plugin.'}) +
    `
<Intro>

The Relay compiler validates your GraphQL documents against the schema, optimizes them, and generates the artifacts and types the runtime uses.

</Intro>

* [CLI](/reference/relay-compiler/cli): running and watching the compiler.
* [Configuration](/reference/relay-compiler/configuration): every option of \`relay.config.js\`, generated from the compiler's schema.
* [Babel plugin](/reference/relay-compiler/babel-plugin): replaces \`graphql\` tagged templates with generated artifacts.
* [ESLint plugin](/reference/relay-compiler/eslint-plugin): lint rules that keep fragments and components in sync.

See also the [installation guide](/learn/installation) and the [compiler architecture](/learn/under-the-hood/compiler-architecture).
`,
);
write(
  'reference/relay-compiler/cli.mdx',
  fm({id: 'cli', title: 'Compiler CLI', slug: '/reference/relay-compiler/cli', sidebar_label: 'CLI', description: 'Command line reference for relay-compiler.'}) +
    `
<Intro>

\`relay-compiler\` is the command line entry point of the compiler.

<TerminalBlock>
relay-compiler [options]
</TerminalBlock>

</Intro>

<Wip />

<InlineToc />

---

## Reference {#reference}

### \`relay-compiler\` {#relay-compiler}

Runs the compiler once using the configuration found in \`relay.config.js\` (or \`relay.config.json\`, or the \`relay\` key of \`package.json\`).

#### Options {#options}

* \`--watch\`: keep running and recompile when files change. Requires [Watchman](https://facebook.github.io/watchman/).
* \`--validate\`: only validate; exit with a non-zero code if any artifact is out of date. Useful in CI.
* \`--repersist\`: force re-persisting all documents when [persisted queries](/learn/advanced/persisted-queries) are configured.
* \`--output <quiet|verbose|debug|quiet-with-errors>\`: control log verbosity.
* \`--project <name>\`: compile only one project of a multi-project config.
* \`<config path>\`: an explicit path to the config file as the first positional argument.

Run \`relay-compiler --help\` to see the full list for the installed version.

---

## Usage {#usage}

### Running the compiler in development {#running-in-development}

<TerminalBlock>
npx relay-compiler --watch
</TerminalBlock>

### Verifying artifacts in CI {#verifying-in-ci}

<TerminalBlock>
npx relay-compiler --validate
</TerminalBlock>

See the [Installation](/learn/installation/compiler) guide for setup.
`,
);
write(
  'reference/relay-compiler/babel-plugin.mdx',
  fm({id: 'babel-plugin', title: 'babel-plugin-relay', slug: '/reference/relay-compiler/babel-plugin', sidebar_label: 'Babel plugin', description: 'Reference for babel-plugin-relay, which turns graphql tagged templates into require calls for generated artifacts.'}) +
    `
<Intro>

\`babel-plugin-relay\` replaces every \`graphql\`\`...\`\` template in your source with a \`require\` of the artifact generated by the compiler.

</Intro>

<Wip />

## Reference {#reference}

### Options {#options}

* \`artifactDirectory\`: must match the compiler's \`artifactDirectory\` when one is configured; otherwise artifacts are resolved from the colocated \`__generated__\` folder.
* \`eagerEsModules\`: emit ES module imports instead of lazy \`require\` calls.
* \`haste\`: (Meta-internal) resolve artifacts by module name.
* \`isDevVariableName\` / \`isDevelopment\`: control the runtime hash check that warns when an artifact is stale.

See [Installation › Babel plugin](/learn/installation/babel-plugin) for setup instructions.
`,
);
write(
  'reference/relay-compiler/eslint-plugin.mdx',
  fm({id: 'eslint-plugin', title: 'eslint-plugin-relay', slug: '/reference/relay-compiler/eslint-plugin', sidebar_label: 'ESLint plugin', description: 'Rules provided by eslint-plugin-relay.'}) +
    `
<Intro>

\`eslint-plugin-relay\` catches common mistakes in \`graphql\` templates and fragment usage before the compiler runs.

</Intro>

<Wip />

## Reference {#reference}

### Rules {#rules}

| Rule | Purpose |
|---|---|
| \`relay/graphql-syntax\` | Reports GraphQL syntax errors in \`graphql\` tags. |
| \`relay/graphql-naming\` | Enforces the \`<Module>_<prop>\` naming convention for fragments and operations. |
| \`relay/generated-flow-types\` | Ensures generated Flow types are imported and used for fragment references. |
| \`relay/unused-fields\` | Reports fields that are selected but never read by the component. |
| \`relay/must-colocate-fragment-spreads\` | Requires fragment spreads to be co-located with the component that uses them. |
| \`relay/no-future-added-value\` | Disallows relying on the \`%future added value\` enum case. |
| \`relay/hook-required-argument\` | Checks that hooks such as \`useFragment\` receive their required arguments. |
| \`relay/function-required-argument\` | Same for imperative functions such as \`readInlineData\`. |

See [Setup › Lint rules](/learn/setup/lint-rules) for installation and recommended configuration.
`,
);

// GraphQL directives: one stub per directive pointing at the combined page
const DIRECTIVES = [
  ['argumentDefinitions', '@argumentDefinitions', 'Declares the local arguments a fragment accepts.', 'argumentdefinitions'],
  ['arguments', '@arguments', 'Passes argument values to a fragment spread.', 'arguments'],
  ['connection', '@connection', 'Marks a field as a paginatable connection.', 'connectionkey-string-filters-string'],
  ['refetchable', '@refetchable', 'Generates a query for refetching or paginating a fragment.', 'refetchablequeryname-string'],
  ['required', '@required', 'Declares what happens when a field is null.', 'requiredaction-none--log--throw'],
  ['catch', '@catch', 'Turns field errors into a result value instead of throwing.', 'catchto-result--null'],
  ['throwOnFieldError', '@throwOnFieldError', 'Throws when any field in the fragment or operation has an error.', 'throwonfielderror'],
  ['alias', '@alias', 'Gives a fragment spread or inline fragment a named key in the data.', 'aliasas-string'],
  ['inline', '@inline', 'Makes a fragment readable with readInlineData.', 'inline'],
  ['relay', '@relay', 'Controls masking and plural fragments.', 'relaypluralboolean'],
  ['module', '@module and @match', 'Enables data-driven dependencies (3D).', 'matchkey-string'],
  ['defer', '@defer', 'Defers part of a query for incremental delivery.', 'deferlabel-string-if-boolean--true'],
  ['stream', '@stream', 'Streams list items incrementally.', 'streamlabel-string-initial_count-int--0-if-boolean--true'],
  ['raw_response_type', '@raw_response_type', 'Generates a type for the raw server response.', 'raw_response_type'],
  ['updatable', '@updatable', 'Marks a fragment or query as writable through the updatable API.', 'updatable'],
  ['assignable', '@assignable', 'Marks a fragment whose data can be assigned to a linked field.', 'assignable'],
  ['edge-directives', 'Edge directives', 'Declarative connection updates: @appendEdge, @prependEdge, @appendNode, @prependNode, @deleteRecord and @deleteEdge.', 'appendedgeconnections-string'],
];
DIRECTIVES.forEach(([id, title, blurb, anchor]) => {
  write(
    `reference/graphql/${id}.mdx`,
    fm({id, title, slug: `/reference/graphql/${id}`, sidebar_label: title, description: `Reference for the ${title} directive in Relay. ${blurb}`}) +
      `
<Intro>

\`${title}\`: ${blurb}

</Intro>

<Wip>

This directive page is a stub. The full reference for \`${title}\` currently lives on the [combined directives page](/reference/graphql/directives#${anchor}).

</Wip>
`,
  );
});

// Tools
write(
  'reference/tools/compiler-explorer.mdx',
  fm({id: 'compiler-explorer', title: 'Compiler Explorer', slug: '/reference/tools/compiler-explorer', sidebar_label: 'Compiler Explorer', description: 'The Relay Compiler Explorer runs the compiler in your browser and shows the generated artifacts.'}) +
    `
<Intro>

The [Compiler Explorer](/compiler-explorer) runs the real Relay compiler in your browser. Paste a schema and a document to see the transformed GraphQL, the reader and normalization ASTs, and the generated types.

</Intro>

<p>
  <a className="rd-button rd-button--primary" href="/compiler-explorer">Open the Compiler Explorer</a>
</p>

## What it is useful for {#what-it-is-useful-for}

* Understanding what a directive such as \`@refetchable\` or \`@connection\` generates.
* Reproducing a compiler error with a minimal schema and document before opening an issue.
* Sharing a reproducible example: the URL encodes the schema and document.

The explorer is built from the compiler crate in this repository, so it always reflects the latest compiler on \`main\`.
`,
);
write(
  'reference/tools/devtools.mdx',
  fm({id: 'devtools', title: 'Relay DevTools', slug: '/reference/tools/devtools', sidebar_label: 'DevTools', description: 'Browser extension for inspecting the Relay store and network requests.'}) +
    `
<Intro>

Relay DevTools is a browser extension that shows the records in the Relay store, the queries that populated them and every network request.

</Intro>

See [Setup › Relay DevTools](/learn/setup/devtools) for installation and a tour of the panels.
`,
);

// Legacy
write(
  'reference/legacy/index.mdx',
  fm({id: 'index', title: 'Legacy APIs', slug: '/reference/legacy', sidebar_label: 'Legacy APIs', description: 'APIs that still work but are not recommended for new code.'}) +
    `
<Intro>

These APIs still work but are not recommended for new code. Each page names the replacement.

</Intro>

* [Imperatively modifying store data (legacy)](/reference/legacy/imperatively-modifying-store-data): use the [type-safe updatable APIs](/learn/updating-data/imperatively-modifying-store-data) instead.
`,
);
