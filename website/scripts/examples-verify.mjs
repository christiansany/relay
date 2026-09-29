/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// CI check for the runnable examples:
//   1. artifacts are up to date (relay-compiler --validate + registry)
//   2. every example type-checks (tsc)
//   3. every compiled operation executes against the in-browser server
//
// Usage: node scripts/examples-verify.mjs

import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE = path.resolve(__dirname, '..');
const EXAMPLES = path.join(WEBSITE, 'examples');

function listExamples() {
  return fs
    .readdirSync(EXAMPLES)
    .filter(name => !name.startsWith('_') && !name.startsWith('.') && fs.statSync(path.join(EXAMPLES, name)).isDirectory());
}

let failures = 0;
function fail(msg) {
  failures += 1;
  console.error(`✗ ${msg}`);
}

// 1. artifacts
try {
  execFileSync(process.execPath, [path.join(__dirname, 'examples-compile.mjs'), '--validate'], {stdio: 'inherit'});
  console.log('✓ artifacts up to date');
} catch (e) {
  fail('artifacts are stale; run `yarn examples:compile`');
}

// 2. typecheck
try {
  execFileSync(path.join(WEBSITE, 'node_modules', '.bin', 'tsc'), ['-p', path.join(EXAMPLES, 'tsconfig.json')], {stdio: 'inherit'});
  console.log('✓ examples type-check');
} catch (e) {
  fail('type errors in examples');
}

// 3. execute every operation against the server
const {createServer} = await import(pathToFileURL(path.join(EXAMPLES, '_shared', 'server.js')).href);
const server = createServer({latency: 0});
for (const name of listExamples()) {
  const gen = path.join(EXAMPLES, name, '__generated__');
  if (!fs.existsSync(gen)) {
    fail(`${name}: no __generated__ folder`);
    continue;
  }
  const files = fs.readdirSync(gen).filter(f => f.endsWith('.graphql.ts'));
  for (const file of files) {
    const src = fs.readFileSync(path.join(gen, file), 'utf8');
    const kind = /"operationKind":\s*"(query|mutation|subscription)"/.exec(src);
    if (!kind) continue; // fragment artifact
    const text = /"text":\s*("(?:[^"\\]|\\.)*")/.exec(src);
    if (!text) {
      fail(`${name}/${file}: could not find operation text`);
      continue;
    }
    const query = JSON.parse(text[1]);
    if (kind[1] === 'subscription') {
      // Only validate; subscriptions need a live iterator.
      try {
        const result = await server.subscribe({text: query, variables: {connections: []}});
        if (result && result.errors) throw new Error(result.errors.map(e => e.message).join('; '));
        if (result && typeof result.return === 'function') await result.return();
        console.log(`✓ ${name}: ${file} (subscription validates)`);
      } catch (e) {
        fail(`${name}/${file}: ${e.message}`);
      }
      continue;
    }
    // Provide plausible variables for common argument names.
    const variables = {};
    const vars = [...query.matchAll(/\$(\w+):\s*([\w!\[\]]+)/g)];
    for (const [, v, type] of vars) {
      if (/ID/.test(type)) variables[v] = v === 'connections' ? [] : v.toLowerCase().includes('story') ? 'story:1' : 'story:1';
      else if (/Int/.test(type)) variables[v] = 2;
      else if (/Boolean/.test(type)) variables[v] = true;
      else if (/String/.test(type)) variables[v] = v === 'cursor' || v === 'after' ? null : 'hello';
      else variables[v] = null;
    }
    if (variables.id && /user\(/i.test(query)) variables.id = 'user:1';
    if (variables.storyId) variables.storyId = 'story:1';
    try {
      const result = await server.execute({text: query, variables, operationKind: kind[1]});
      if (result.errors && result.errors.length) {
        fail(`${name}/${file}: ${result.errors.map(e => e.message).join('; ')}`);
      } else {
        console.log(`✓ ${name}: ${file}`);
      }
    } catch (e) {
      fail(`${name}/${file}: ${e.message}`);
    }
  }
}

if (failures) {
  console.error(`\n${failures} problem(s) found in examples.`);
  process.exit(1);
}
console.log('\nAll examples verified.');
