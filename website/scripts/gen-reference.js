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

// Generates reference tables from the Relay source tree.
//
// Usage (from website/):
//   node scripts/gen-reference.js        # or: yarn gen:reference
//
// Currently generates:
//   src/components/reference/feature-flags.json
//     from packages/relay-runtime/util/RelayFeatureFlags.js. Every field of
//     `export type FeatureFlags = {...}` becomes one entry
//     {name, type, default, description}; the description is the `//` or
//     `/** */` comment block directly above the field in the type, and the
//     default is the value assigned in `const RelayFeatureFlags: FeatureFlags
//     = {...}`.
//
// Commit the generated JSON: `configuration.mdx` renders it through
// <FeatureFlagsTable /> and the site build does not run this script.
//
// The parser is a small hand-written scanner rather than a Flow parser so it
// has no dependency on Babel; it understands the subset of Flow syntax the
// feature-flags module uses (object types with optional `?` prefixes,
// function types with parentheses/arrows, trailing commas, line and block
// comments).

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const SOURCE = path.join(
  ROOT,
  'packages',
  'relay-runtime',
  'util',
  'RelayFeatureFlags.js',
);
const OUT_DIR = path.join(__dirname, '..', 'src', 'components', 'reference');
const OUT = path.join(OUT_DIR, 'feature-flags.json');

/**
 * Returns the text between the `{` that follows `startPattern` and its
 * matching `}`.
 */
function extractBlock(source, startPattern) {
  const start = source.search(startPattern);
  if (start === -1) {
    throw new Error(`gen-reference: could not find ${startPattern}`);
  }
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    const ch = source[i];
    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0) {
        return source.slice(open + 1, i);
      }
    }
  }
  throw new Error(`gen-reference: unbalanced braces after ${startPattern}`);
}

/**
 * Splits the body of an object literal / object type into top-level
 * `key: value` entries, keeping the comment lines that precede each entry.
 * Nesting inside (), {}, [] and <> is respected so multi-line function types
 * stay on one entry.
 */
function parseEntries(body) {
  const entries = [];
  let pendingComment = [];
  let current = null; // {name, raw, comment}
  let depth = 0;
  const lines = body.split('\n');
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (current == null) {
      if (line === '') {
        // A blank line separates a comment from the field it documents only
        // when nothing follows; keep collecting and let the field decide.
        continue;
      }
      if (line.startsWith('//')) {
        pendingComment.push(line.replace(/^\/\/\s?/, ''));
        continue;
      }
      if (line.startsWith('/*')) {
        pendingComment.push(
          line.replace(/^\/\*+\s?/, '').replace(/\s*\*+\/$/, ''),
        );
        continue;
      }
      if (line.startsWith('*')) {
        pendingComment.push(line.replace(/^\*+\/?\s?/, ''));
        continue;
      }
      const match = line.match(/^([A-Za-z_$][\w$]*)\s*:\s*(.*)$/);
      if (!match) {
        // Not a field (e.g. a spread); reset comments and move on.
        pendingComment = [];
        continue;
      }
      current = {
        name: match[1],
        raw: match[2],
        comment: pendingComment.join(' ').replace(/\s+/g, ' ').trim(),
      };
      pendingComment = [];
    } else {
      current.raw += ' ' + line;
    }
    // Track nesting to know when the value ends.
    for (const ch of current.raw) {
      if ('({[<'.includes(ch)) depth++;
      else if (')}]>'.includes(ch)) depth--;
    }
    // `=>` contains a `>` that is not a closing bracket; compensate.
    depth += (current.raw.match(/=>/g) || []).length;
    if (depth <= 0 && /,\s*$/.test(current.raw)) {
      current.raw = current.raw.replace(/,\s*$/, '').trim();
      entries.push(current);
      current = null;
      depth = 0;
    } else if (depth <= 0 && current.raw !== '' && !/,\s*$/.test(current.raw)) {
      // Last entry may lack a trailing comma.
      depth = 0;
    }
  }
  if (current != null) {
    current.raw = current.raw.replace(/,\s*$/, '').trim();
    entries.push(current);
  }
  return entries;
}

function main() {
  const source = fs.readFileSync(SOURCE, 'utf8');
  const typeBody = extractBlock(source, /export type FeatureFlags\s*=/);
  const valueBody = extractBlock(
    source,
    /const RelayFeatureFlags\s*:\s*FeatureFlags\s*=/,
  );

  const types = parseEntries(typeBody);
  const defaults = new Map(parseEntries(valueBody).map(e => [e.name, e.raw]));

  const flags = types.map(entry => {
    if (!defaults.has(entry.name)) {
      throw new Error(
        `gen-reference: ${entry.name} is in the FeatureFlags type but has no default value`,
      );
    }
    return {
      name: entry.name,
      type: entry.raw,
      default: defaults.get(entry.name),
      description: entry.comment,
    };
  });
  for (const name of defaults.keys()) {
    if (!types.some(t => t.name === name)) {
      throw new Error(
        `gen-reference: ${name} has a default value but is missing from the FeatureFlags type`,
      );
    }
  }
  if (flags.length === 0) {
    throw new Error('gen-reference: no feature flags found');
  }

  fs.mkdirSync(OUT_DIR, {recursive: true});
  fs.writeFileSync(OUT, JSON.stringify(flags, null, 2) + '\n');
  const documented = flags.filter(f => f.description !== '').length;
  console.log(
    `✓ wrote ${path.relative(process.cwd(), OUT)} (${flags.length} flags, ${documented} with descriptions)`,
  );
}

main();
