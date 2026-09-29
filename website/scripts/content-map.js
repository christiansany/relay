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

// Machine-readable version of .claude/plans/relay-docs-overhaul/content-map.md
// Each entry: old file (relative to website/docs) -> new file + new URL.
// `title` overrides the page title, `label` the sidebar label.
// Entries with `partial: true` are MDX partials (not pages).

const MAP = [
  // ---- root / getting started / editor ----------------------------------
  ['home.mdx', 'learn/index.mdx', '/learn', {title: 'Quick Start', label: 'Quick Start'}],
  ['getting-started/quick-start.mdx', 'learn/installation/index.mdx', '/learn/installation', {title: 'Installation', label: 'Installation'}],
  ['getting-started/compiler.mdx', 'learn/installation/compiler.mdx', '/learn/installation/compiler', {title: 'Relay Compiler', label: 'Compiler'}],
  ['getting-started/compiler-config.mdx', 'reference/relay-compiler/configuration.mdx', '/reference/relay-compiler/configuration', {title: 'Compiler configuration', label: 'Configuration'}],
  ['getting-started/babel-plugin.mdx', 'learn/installation/babel-plugin.mdx', '/learn/installation/babel-plugin', {title: 'Babel plugin', label: 'Babel plugin'}],
  ['getting-started/lint-rules.mdx', 'learn/setup/lint-rules.mdx', '/learn/setup/lint-rules', {title: 'Lint rules', label: 'Lint rules'}],
  ['getting-started/production.mdx', 'learn/setup/production.mdx', '/learn/setup/production', {title: 'Production build', label: 'Production build'}],
  ['editor-support.mdx', 'learn/setup/editor.mdx', '/learn/setup/editor', {title: 'Editor setup', label: 'Editor setup'}],

  // ---- tutorial -----------------------------------------------------------
  ['tutorial/intro.mdx', 'learn/tutorial/index.mdx', '/learn/tutorial', {title: 'Tutorial: Newsfeed', label: 'Tutorial: Newsfeed'}],
  ['tutorial/graphql.mdx', 'learn/tutorial/graphql-and-relay.mdx', '/learn/tutorial/graphql-and-relay', {title: 'GraphQL and Relay', label: 'GraphQL and Relay'}],
  ['tutorial/queries-1.mdx', 'learn/tutorial/queries.mdx', '/learn/tutorial/queries', {title: 'Query Basics', label: 'Queries'}],
  ['tutorial/fragments-1.mdx', 'learn/tutorial/fragments.mdx', '/learn/tutorial/fragments', {title: 'Fragments', label: 'Fragments'}],
  ['tutorial/arrays-lists.mdx', 'learn/tutorial/arrays-and-lists.mdx', '/learn/tutorial/arrays-and-lists', {title: 'Arrays and Lists', label: 'Arrays and lists'}],
  ['tutorial/queries-2.mdx', 'learn/tutorial/preloaded-queries.mdx', '/learn/tutorial/preloaded-queries', {title: 'Queries for Interactions', label: 'Queries for interactions'}],
  ['tutorial/interfaces-polymorphism.mdx', 'learn/tutorial/interfaces-and-polymorphism.mdx', '/learn/tutorial/interfaces-and-polymorphism', {title: 'Interfaces and Polymorphism', label: 'Interfaces and polymorphism'}],
  ['tutorial/refetchable-fragments.mdx', 'learn/tutorial/refetchable-fragments.mdx', '/learn/tutorial/refetchable-fragments', {title: 'Refetchable Fragments', label: 'Refetchable fragments'}],
  ['tutorial/mutations-updates.mdx', 'learn/tutorial/mutations-and-updates.mdx', '/learn/tutorial/mutations-and-updates', {title: 'Mutations and Updates', label: 'Mutations and updates'}],
  ['tutorial/organizing-mutations-queries-and-subscriptions.mdx', 'learn/advanced/organizing-graphql-documents.mdx', '/learn/advanced/organizing-graphql-documents', {title: 'Organizing GraphQL Operations', label: 'Organizing GraphQL documents'}],

  // ---- guided tour -> learn chapters ---------------------------------------
  ['guided-tour/rendering/environment.mdx', 'learn/fetching-data/environment.mdx', '/learn/fetching-data/environment', {title: 'The Relay Environment', label: 'The Relay Environment'}],
  ['guided-tour/rendering/queries.mdx', 'learn/fetching-data/queries.mdx', '/learn/fetching-data/queries', {title: 'Queries', label: 'Queries'}],
  ['guided-tour/rendering/fragments.mdx', 'learn/fetching-data/fragments.mdx', '/learn/fetching-data/fragments', {title: 'Fragments', label: 'Fragments'}],
  ['guided-tour/rendering/variables.mdx', 'learn/fetching-data/variables.mdx', '/learn/fetching-data/variables', {title: 'Variables', label: 'Variables'}],
  ['guided-tour/rendering/loading-states.mdx', 'learn/fetching-data/loading-states.mdx', '/learn/fetching-data/loading-states', {title: 'Loading States with Suspense', label: 'Loading states with Suspense'}],
  ['guided-tour/rendering/error-states.mdx', 'learn/fetching-data/error-states.mdx', '/learn/fetching-data/error-states', {title: 'Error States with ErrorBoundaries', label: 'Error states'}],
  ['guided-tour/list-data/connections.mdx', 'learn/lists-and-pagination/connections.mdx', '/learn/lists-and-pagination/connections', {title: 'Connections', label: 'Connections'}],
  ['guided-tour/list-data/rendering-connections.mdx', 'learn/lists-and-pagination/rendering-connections.mdx', '/learn/lists-and-pagination/rendering-connections', {title: 'Rendering Connections', label: 'Rendering connections'}],
  ['guided-tour/list-data/pagination.mdx', 'learn/lists-and-pagination/pagination.mdx', '/learn/lists-and-pagination/pagination', {title: 'Pagination', label: 'Pagination'}],
  ['guided-tour/list-data/advanced-pagination.mdx', 'learn/lists-and-pagination/advanced-pagination.mdx', '/learn/lists-and-pagination/advanced-pagination', {title: 'Advanced Pagination Use Cases', label: 'Advanced pagination'}],
  ['guided-tour/list-data/streaming-pagination.mdx', 'learn/lists-and-pagination/streaming-pagination.mdx', '/learn/lists-and-pagination/streaming-pagination', {title: 'Streaming Pagination', label: 'Streaming pagination', tag: 'experimental'}],
  ['guided-tour/updating-data/introduction.mdx', 'learn/updating-data/index.mdx', '/learn/updating-data', {title: 'Updating Data', label: 'Updating Data'}],
  ['guided-tour/updating-data/graphql-mutations.mdx', 'learn/updating-data/mutations.mdx', '/learn/updating-data/mutations', {title: 'Mutations', label: 'Mutations'}],
  ['guided-tour/updating-data/updating-connections.mdx', 'learn/updating-data/updating-connections.mdx', '/learn/updating-data/updating-connections', {title: 'Updating Connections', label: 'Updating connections'}],
  ['guided-tour/updating-data/graphql-subscriptions.mdx', 'learn/updating-data/subscriptions.mdx', '/learn/updating-data/subscriptions', {title: 'Subscriptions', label: 'Subscriptions'}],
  ['guided-tour/updating-data/imperatively-modifying-store-data.mdx', 'learn/updating-data/imperatively-modifying-store-data.mdx', '/learn/updating-data/imperatively-modifying-store-data', {title: 'Imperatively Modifying Store Data', label: 'Imperatively modifying store data'}],
  ['guided-tour/updating-data/imperatively-modifying-linked-fields.mdx', 'learn/updating-data/imperatively-modifying-linked-fields.mdx', '/learn/updating-data/imperatively-modifying-linked-fields', {title: 'Imperatively Modifying Linked Fields', label: 'Imperatively modifying linked fields'}],
  ['guided-tour/updating-data/typesafe-updaters-faq.mdx', 'learn/updating-data/typesafe-updaters-faq.mdx', '/learn/updating-data/typesafe-updaters-faq', {title: 'Type-safe Updaters FAQ', label: 'Type-safe updaters FAQ'}],
  ['guided-tour/updating-data/local-data-updates.mdx', 'learn/updating-data/local-data-updates.mdx', '/learn/updating-data/local-data-updates', {title: 'Local Data Updates', label: 'Local data updates'}],
  ['guided-tour/updating-data/client-only-data.mdx', 'learn/updating-data/client-only-data.mdx', '/learn/updating-data/client-only-data', {title: 'Client-only Data', label: 'Client-only data'}],
  ['guided-tour/updating-data/imperatively-modifying-store-data-legacy.mdx', 'reference/legacy/imperatively-modifying-store-data.mdx', '/reference/legacy/imperatively-modifying-store-data', {title: 'Imperatively Modifying Store Data (legacy)', label: 'Imperatively modifying store data (legacy)', tag: 'deprecated'}],
  ['guided-tour/refetching/refreshing-queries.mdx', 'learn/refetching/refreshing-queries.mdx', '/learn/refetching/refreshing-queries', {title: 'Refreshing Queries', label: 'Refreshing queries'}],
  ['guided-tour/refetching/refetching-queries-with-different-data.mdx', 'learn/refetching/refetching-with-different-data.mdx', '/learn/refetching/refetching-with-different-data', {title: 'Refetching Queries with Different Data', label: 'Refetching with different data'}],
  ['guided-tour/reusing-cached-data/introduction.mdx', 'learn/caching/index.mdx', '/learn/caching', {title: 'Caching and the Store', label: 'Caching and the Store'}],
  ['guided-tour/reusing-cached-data/fetch-policies.mdx', 'learn/caching/fetch-policies.mdx', '/learn/caching/fetch-policies', {title: 'Fetch Policies', label: 'Fetch policies'}],
  ['guided-tour/reusing-cached-data/presence-of-data.mdx', 'learn/caching/presence-of-data.mdx', '/learn/caching/presence-of-data', {title: 'Presence of Data', label: 'Presence of data'}],
  ['guided-tour/reusing-cached-data/staleness-of-data.mdx', 'learn/caching/staleness-of-data.mdx', '/learn/caching/staleness-of-data', {title: 'Staleness of Data', label: 'Staleness of data'}],
  ['guided-tour/reusing-cached-data/rendering-partially-cached-data.mdx', 'learn/caching/rendering-partially-cached-data.mdx', '/learn/caching/rendering-partially-cached-data', {title: 'Rendering Partially Cached Data', label: 'Rendering partially cached data'}],
  ['guided-tour/reusing-cached-data/filling-in-missing-data.mdx', 'learn/caching/missing-field-handlers.mdx', '/learn/caching/missing-field-handlers', {title: 'Filling in Missing Data (Missing Field Handlers)', label: 'Filling in missing data'}],
  ['guided-tour/managing-data-outside-react/retaining-queries.mdx', 'learn/caching/retaining-queries.mdx', '/learn/caching/retaining-queries', {title: 'Retaining Queries', label: 'Retaining queries'}],

  // ---- guides -> learn chapters / reference ----------------------------------
  ['guides/required-directive.mdx', 'learn/errors-and-nullability/required.mdx', '/learn/errors-and-nullability/required', {title: '@required', label: '@required'}],
  ['guides/catch-directive.mdx', 'learn/errors-and-nullability/catch.mdx', '/learn/errors-and-nullability/catch', {title: '@catch', label: '@catch'}],
  ['guides/throw-on-field-error-directive.mdx', 'learn/errors-and-nullability/throw-on-field-error.mdx', '/learn/errors-and-nullability/throw-on-field-error', {title: '@throwOnFieldError', label: '@throwOnFieldError'}],
  ['guides/semantic-nullability.mdx', 'learn/errors-and-nullability/semantic-nullability.mdx', '/learn/errors-and-nullability/semantic-nullability', {title: 'Semantic Nullability', label: 'Semantic nullability', tag: 'experimental'}],
  ['guides/alias-directive.mdx', 'learn/advanced/alias.mdx', '/learn/advanced/alias', {title: '@alias and Fragment Aliasing', label: '@alias'}],
  ['guides/data-driven-dependencies/introduction.mdx', 'learn/advanced/data-driven-dependencies/index.mdx', '/learn/advanced/data-driven-dependencies', {title: 'Data-Driven Dependencies (3D)', label: 'Data-driven dependencies'}],
  ['guides/data-driven-dependencies/server-3d.mdx', 'learn/advanced/data-driven-dependencies/server.mdx', '/learn/advanced/data-driven-dependencies/server', {title: 'Server 3D', label: 'Server 3D'}],
  ['guides/data-driven-dependencies/client-3d.mdx', 'learn/advanced/data-driven-dependencies/client.mdx', '/learn/advanced/data-driven-dependencies/client', {title: 'Client 3D', label: 'Client 3D'}],
  ['guides/data-driven-dependencies/configuration.mdx', 'learn/advanced/data-driven-dependencies/configuration.mdx', '/learn/advanced/data-driven-dependencies/configuration', {title: '3D Configuration', label: 'Configuration'}],
  ['guides/persisted-queries.mdx', 'learn/advanced/persisted-queries.mdx', '/learn/advanced/persisted-queries', {title: 'Persisted Queries', label: 'Persisted queries'}],
  ['guides/network-layer.mdx', 'learn/advanced/network-layer.mdx', '/learn/advanced/network-layer', {title: 'Custom Network Layer', label: 'Network layer'}],
  ['guides/graphql-server-specification.mdx', 'learn/advanced/graphql-server-specification.mdx', '/learn/advanced/graphql-server-specification', {title: 'GraphQL Server Specification', label: 'GraphQL server specification'}],
  ['guides/codemods.mdx', 'reference/tools/codemods.mdx', '/reference/tools/codemods', {title: 'Codemods', label: 'Codemods'}],
  ['guides/document-comparison.mdx', 'learn/misc/document-comparison.mdx', '/learn/misc/document-comparison', {title: 'Document Comparison', label: 'Document comparison', misc: true}],
  ['guides/type-emission.mdx', 'learn/setup/typescript-and-flow.mdx', '/learn/setup/typescript-and-flow', {title: 'TypeScript and Flow', label: 'TypeScript and Flow'}],
  ['guides/testing-relay-components.mdx', 'learn/testing/testing-components.mdx', '/learn/testing/testing-components', {title: 'Testing Relay Components', label: 'Testing Relay components'}],
  ['guides/testing-relay-with-preloaded-queries.mdx', 'learn/testing/testing-preloaded-queries.mdx', '/learn/testing/testing-preloaded-queries', {title: 'Testing with Preloaded Queries', label: 'Testing with preloaded queries'}],
  ['guides/client-schema-extensions.mdx', 'learn/client-data/client-schema-extensions.mdx', '/learn/client-data/client-schema-extensions', {title: 'Client Schema Extensions', label: 'Client schema extensions'}],
  ['guides/relay-resolvers/introduction.mdx', 'learn/client-data/resolvers/index.mdx', '/learn/client-data/resolvers', {title: 'Relay Resolvers', label: 'Relay Resolvers'}],
  ['guides/relay-resolvers/enabling.mdx', 'learn/client-data/resolvers/enabling.mdx', '/learn/client-data/resolvers/enabling', {title: 'Enabling Relay Resolvers', label: 'Enabling'}],
  ['guides/relay-resolvers/defining-types.mdx', 'learn/client-data/resolvers/defining-types.mdx', '/learn/client-data/resolvers/defining-types', {title: 'Defining Types', label: 'Defining types'}],
  ['guides/relay-resolvers/defining-fields.mdx', 'learn/client-data/resolvers/defining-fields.mdx', '/learn/client-data/resolvers/defining-fields', {title: 'Defining Fields', label: 'Defining fields'}],
  ['guides/relay-resolvers/return-types.mdx', 'learn/client-data/resolvers/return-types.mdx', '/learn/client-data/resolvers/return-types', {title: 'Return Types', label: 'Return types'}],
  ['guides/relay-resolvers/field-arguments.mdx', 'learn/client-data/resolvers/field-arguments.mdx', '/learn/client-data/resolvers/field-arguments', {title: 'Field Arguments', label: 'Field arguments'}],
  ['guides/relay-resolvers/context.mdx', 'learn/client-data/resolvers/context.mdx', '/learn/client-data/resolvers/context', {title: 'Context', label: 'Context'}],
  ['guides/relay-resolvers/derived-fields.mdx', 'learn/client-data/resolvers/derived-fields.mdx', '/learn/client-data/resolvers/derived-fields', {title: 'Derived Fields', label: 'Derived fields'}],
  ['guides/relay-resolvers/live-fields.mdx', 'learn/client-data/resolvers/live-fields.mdx', '/learn/client-data/resolvers/live-fields', {title: 'Live Fields', label: 'Live fields'}],
  ['guides/relay-resolvers/suspense.mdx', 'learn/client-data/resolvers/suspense.mdx', '/learn/client-data/resolvers/suspense', {title: 'Suspense', label: 'Suspense'}],
  ['guides/relay-resolvers/errors.mdx', 'learn/client-data/resolvers/errors.mdx', '/learn/client-data/resolvers/errors', {title: 'Errors', label: 'Errors'}],
  ['guides/relay-resolvers/descriptions.mdx', 'learn/client-data/resolvers/descriptions.mdx', '/learn/client-data/resolvers/descriptions', {title: 'Descriptions', label: 'Descriptions'}],
  ['guides/relay-resolvers/deprecated.mdx', 'learn/client-data/resolvers/deprecation.mdx', '/learn/client-data/resolvers/deprecation', {title: 'Deprecation', label: 'Deprecation'}],
  ['guides/relay-resolvers/limitations.mdx', 'learn/client-data/resolvers/limitations.mdx', '/learn/client-data/resolvers/limitations', {title: 'Limitations', label: 'Limitations'}],

  // ---- api reference -> reference -------------------------------------------
  ['api-reference/hooks/relay-environment-provider.mdx', 'reference/react-relay/RelayEnvironmentProvider.mdx', '/reference/react-relay/RelayEnvironmentProvider', {title: 'RelayEnvironmentProvider', label: '<RelayEnvironmentProvider>'}],
  ['api-reference/hooks/use-relay-environment.mdx', 'reference/react-relay/useRelayEnvironment.mdx', '/reference/react-relay/useRelayEnvironment', {title: 'useRelayEnvironment', label: 'useRelayEnvironment'}],
  ['api-reference/hooks/use-preloaded-query.mdx', 'reference/react-relay/usePreloadedQuery.mdx', '/reference/react-relay/usePreloadedQuery', {title: 'usePreloadedQuery', label: 'usePreloadedQuery'}],
  ['api-reference/hooks/use-query-loader.mdx', 'reference/react-relay/useQueryLoader.mdx', '/reference/react-relay/useQueryLoader', {title: 'useQueryLoader', label: 'useQueryLoader'}],
  ['api-reference/hooks/load-query.mdx', 'reference/react-relay/loadQuery.mdx', '/reference/react-relay/loadQuery', {title: 'loadQuery', label: 'loadQuery'}],
  ['api-reference/hooks/use-lazy-load-query.mdx', 'reference/react-relay/useLazyLoadQuery.mdx', '/reference/react-relay/useLazyLoadQuery', {title: 'useLazyLoadQuery', label: 'useLazyLoadQuery'}],
  ['api-reference/hooks/_use-lazy-load-query-extra.mdx', 'reference/react-relay/_useLazyLoadQueryExtra.mdx', null, {partial: true}],
  ['api-reference/hooks/use-client-query.mdx', 'reference/react-relay/useClientQuery.mdx', '/reference/react-relay/useClientQuery', {title: 'useClientQuery', label: 'useClientQuery'}],
  ['api-reference/hooks/use-fragment.mdx', 'reference/react-relay/useFragment.mdx', '/reference/react-relay/useFragment', {title: 'useFragment', label: 'useFragment'}],
  ['api-reference/hooks/use-refetchable-fragment.mdx', 'reference/react-relay/useRefetchableFragment.mdx', '/reference/react-relay/useRefetchableFragment', {title: 'useRefetchableFragment', label: 'useRefetchableFragment'}],
  ['api-reference/hooks/use-pagination-fragment.mdx', 'reference/react-relay/usePaginationFragment.mdx', '/reference/react-relay/usePaginationFragment', {title: 'usePaginationFragment', label: 'usePaginationFragment'}],
  ['api-reference/hooks/use-prefetchable-forward-pagination-fragment.mdx', 'reference/react-relay/usePrefetchableForwardPaginationFragment.mdx', '/reference/react-relay/usePrefetchableForwardPaginationFragment', {title: 'usePrefetchableForwardPaginationFragment', label: 'usePrefetchableForwardPaginationFragment'}],
  ['api-reference/hooks/use-mutation.mdx', 'reference/react-relay/useMutation.mdx', '/reference/react-relay/useMutation', {title: 'useMutation', label: 'useMutation'}],
  ['api-reference/hooks/use-subscription.mdx', 'reference/react-relay/useSubscription.mdx', '/reference/react-relay/useSubscription', {title: 'useSubscription', label: 'useSubscription'}],
  ['api-reference/entrypoint-apis/entrypoint-container.mdx', 'reference/react-relay/EntryPointContainer.mdx', '/reference/react-relay/EntryPointContainer', {title: 'EntryPointContainer', label: '<EntryPointContainer>'}],
  ['api-reference/entrypoint-apis/load-entrypoint.mdx', 'reference/react-relay/loadEntryPoint.mdx', '/reference/react-relay/loadEntryPoint', {title: 'loadEntryPoint', label: 'loadEntryPoint'}],
  ['api-reference/entrypoint-apis/use-entrypoint-loader.mdx', 'reference/react-relay/useEntryPointLoader.mdx', '/reference/react-relay/useEntryPointLoader', {title: 'useEntryPointLoader', label: 'useEntryPointLoader'}],
  ['api-reference/relay-runtime/relay-environment.mdx', 'reference/relay-runtime/Environment.mdx', '/reference/relay-runtime/Environment', {title: 'Environment', label: 'Environment'}],
  ['api-reference/relay-runtime/store.mdx', 'reference/relay-runtime/Store.mdx', '/reference/relay-runtime/Store', {title: 'Store', label: 'Store'}],
  ['api-reference/relay-runtime/commit-mutation.mdx', 'reference/relay-runtime/commitMutation.mdx', '/reference/relay-runtime/commitMutation', {title: 'commitMutation', label: 'commitMutation'}],
  ['api-reference/relay-runtime/fetch-query.mdx', 'reference/relay-runtime/fetchQuery.mdx', '/reference/relay-runtime/fetchQuery', {title: 'fetchQuery', label: 'fetchQuery'}],
  ['api-reference/relay-runtime/request-subscription.mdx', 'reference/relay-runtime/requestSubscription.mdx', '/reference/relay-runtime/requestSubscription', {title: 'requestSubscription', label: 'requestSubscription'}],
  ['api-reference/relay-runtime/observe-fragment.mdx', 'reference/relay-runtime/observeFragment.mdx', '/reference/relay-runtime/observeFragment', {title: 'observeFragment', label: 'observeFragment'}],
  ['api-reference/relay-runtime/wait-for-fragment-data.mdx', 'reference/relay-runtime/waitForFragmentData.mdx', '/reference/relay-runtime/waitForFragmentData', {title: 'waitForFragmentData', label: 'waitForFragmentData'}],
  ['api-reference/relay-runtime/runtime-configuration.mdx', 'reference/relay-runtime/configuration.mdx', '/reference/relay-runtime/configuration', {title: 'Runtime configuration', label: 'Runtime configuration'}],
  ['api-reference/relay-runtime/field-logger.mdx', 'reference/relay-runtime/field-logger.mdx', '/reference/relay-runtime/field-logger', {title: 'Field logger', label: 'Field logger'}],
  ['api-reference/types/CacheConfig.mdx', 'reference/relay-runtime/types/_CacheConfig.mdx', null, {partial: true}],
  ['api-reference/types/Disposable.mdx', 'reference/relay-runtime/types/_Disposable.mdx', null, {partial: true}],
  ['api-reference/types/GraphQLSubscriptionConfig.mdx', 'reference/relay-runtime/types/_GraphQLSubscriptionConfig.mdx', null, {partial: true}],
  ['api-reference/types/MutationConfig.mdx', 'reference/relay-runtime/types/_MutationConfig.mdx', null, {partial: true}],
  ['api-reference/types/SelectorStoreUpdater.mdx', 'reference/relay-runtime/types/_SelectorStoreUpdater.mdx', null, {partial: true}],
  ['api-reference/types/UploadableMap.mdx', 'reference/relay-runtime/types/_UploadableMap.mdx', null, {partial: true}],
  ['api-reference/relay-resolvers/docblock-format.mdx', 'reference/relay-resolvers/docblock-format.mdx', '/reference/relay-resolvers/docblock-format', {title: 'Docblock format', label: 'Docblock format'}],
  ['api-reference/relay-resolvers/runtime-functions.mdx', 'reference/relay-resolvers/runtime-functions.mdx', '/reference/relay-resolvers/runtime-functions', {title: 'Runtime functions', label: 'Runtime functions'}],
  ['api-reference/graphql/graphql-directives.mdx', 'reference/graphql/directives.mdx', '/reference/graphql/directives', {title: 'GraphQL directives', label: 'All directives'}],
  ['glossary/glossary.mdx', 'reference/glossary.mdx', '/reference/glossary', {title: 'Glossary', label: 'Glossary'}],

  // ---- principles, debugging, errors, community --------------------------------
  ['principles-and-architecture/thinking-in-graphql.mdx', 'learn/thinking-in-graphql.mdx', '/learn/thinking-in-graphql', {title: 'Thinking in GraphQL', label: 'Thinking in GraphQL'}],
  ['principles-and-architecture/thinking-in-relay.mdx', 'learn/thinking-in-relay.mdx', '/learn/thinking-in-relay', {title: 'Thinking in Relay', label: 'Thinking in Relay'}],
  ['principles-and-architecture/architecture-overview.mdx', 'learn/under-the-hood/architecture-overview.mdx', '/learn/under-the-hood/architecture-overview', {title: 'Architecture Overview', label: 'Architecture overview'}],
  ['principles-and-architecture/compiler-architecture.mdx', 'learn/under-the-hood/compiler-architecture.mdx', '/learn/under-the-hood/compiler-architecture', {title: 'Compiler Architecture', label: 'Compiler architecture'}],
  ['principles-and-architecture/runtime-architecture.mdx', 'learn/under-the-hood/runtime-architecture.mdx', '/learn/under-the-hood/runtime-architecture', {title: 'Runtime Architecture', label: 'Runtime architecture'}],
  ['principles-and-architecture/videos.mdx', 'community/videos.mdx', '/community/videos', {title: 'Videos', label: 'Videos'}],
  ['debugging/relay-devtools.mdx', 'learn/setup/devtools.mdx', '/learn/setup/devtools', {title: 'Relay DevTools', label: 'Relay DevTools'}],
  ['debugging/why-null.mdx', 'learn/debugging/why-is-my-field-null.mdx', '/learn/debugging/why-is-my-field-null', {title: 'Why is my field null?', label: 'Why is my field null?'}],
  ['debugging/inconsistent-typename-error.mdx', 'learn/debugging/inconsistent-typename.mdx', '/learn/debugging/inconsistent-typename', {title: 'Inconsistent __typename error', label: 'Inconsistent __typename'}],
  ['debugging/disallowed-id-types-error.mdx', 'learn/debugging/disallowed-id-types.mdx', '/learn/debugging/disallowed-id-types', {title: 'Disallowed ID types error', label: 'Disallowed ID types'}],
  ['debugging/declarative-mutation-directives.mdx', 'learn/misc/declarative-mutation-directives.mdx', '/learn/misc/declarative-mutation-directives', {title: 'Declarative Mutation Directives', label: 'Declarative mutation directives', misc: true}],
  ['error-reference/unknown-field.mdx', 'learn/debugging/unknown-field.mdx', '/learn/debugging/unknown-field', {title: 'Unknown field error', label: 'Unknown field'}],
  ['community/learning-resources.mdx', 'community/learning-resources.mdx', '/community/learning-resources', {title: 'Learning Resources', label: 'Learning resources'}],
];

// Old URLs that were served by src/pages or special routes.
const EXTRA_REDIRECTS = [
  ['/docs/', '/learn'],
  ['/docs', '/learn'],
  ['/help', '/community/help'],
  ['/help/', '/community/help'],
  ['/users', '/community/showcase'],
  ['/users/', '/community/showcase'],
  ['/versions', '/community/versions'],
  ['/versions/', '/community/versions'],
  ['/docs/guided-tour/', '/learn/fetching-data'],
  ['/docs/guided-tour', '/learn/fetching-data'],
  ['/docs/guided-tour/list-data/updating-connections/', '/learn/updating-data/updating-connections'],
  ['/docs/guided-tour/accessing-data-without-react/retaining-queries/', '/learn/caching/retaining-queries'],
  ['/docs/api-reference/graphql-and-directives/', '/reference/graphql/directives'],
  ['/docs/community-learning-resources/', '/community/learning-resources'],
  ['/docs/glossary/', '/reference/glossary'],
];

module.exports = {
  entries: MAP.map(([from, to, url, opts]) => ({from, to, url, ...(opts || {})})),
  extraRedirects: EXTRA_REDIRECTS,
};
