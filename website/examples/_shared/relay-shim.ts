// Sandpack does not run babel-plugin-relay, so `graphql` tagged templates
// would throw at runtime. This shim replaces `graphql` with a lookup into the
// artifacts the Relay compiler generated for this example (see
// __generated__/index.ts, written by scripts/examples-compile.mjs).
// @ts-ignore -- exists only inside the sandbox (generated per example)
import ARTIFACTS from '../__generated__/index';

declare const require: (id: string) => any;
const ReactRelay = require('react-relay');
const RelayRuntime = require('relay-runtime');

function graphqlShim(strings: TemplateStringsArray): any {
  const text = strings.join('');
  const match = /(?:fragment|query|mutation|subscription)\s+([A-Za-z0-9_]+)/.exec(text);
  const name = match ? match[1] : null;
  const artifact = name ? (ARTIFACTS as Record<string, any>)[name] : null;
  if (!artifact) {
    throw new Error(
      `No compiled artifact found for "${name ?? '<unknown>'}". ` +
        'Editing GraphQL inside graphql`...` requires the Relay compiler; ' +
        'see https://relay.dev/compiler-explorer to inspect what it generates.',
    );
  }
  return artifact;
}

// react-relay and relay-runtime are CommonJS modules with plain export
// objects, so patching the export is enough for `import {graphql}` users.
ReactRelay.graphql = graphqlShim;
RelayRuntime.graphql = graphqlShim;

export {};
