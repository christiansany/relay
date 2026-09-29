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

// Generates the directives index table from the Relay compiler source tree.
//
// Usage (from website/):
//   node scripts/gen-directives-index.js
//
// Reads every `directive @name(...) on LOCATIONS` declaration (with its SDL
// doc comment) from
//   compiler/crates/relay-schema/src/relay-extensions.graphql
// skips internal/private directives listed in
//   scripts/directives-allowlist.json
// maps every remaining directive to the reference page that documents it,
// and writes the result to
//   src/components/reference/directives.json
// which `docs/reference/graphql/directives.mdx` renders through
// `<DirectivesTable />`.
//
// A handful of directives are not declared in relay-extensions.graphql at
// all (`@arguments`/`@argumentDefinitions` are special-cased in the IR
// layer; `@semanticNonNull`/`@fetchable` are server-side schema directives)
// -- those four rows are hardcoded below rather than parsed.
//
// Commit the generated JSON: the site build does not run this script.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const SOURCE = path.join(
  ROOT,
  'compiler',
  'crates',
  'relay-schema',
  'src',
  'relay-extensions.graphql',
);
const ALLOWLIST_PATH = path.join(__dirname, 'directives-allowlist.json');
const OUT_DIR = path.join(__dirname, '..', 'src', 'components', 'reference');
const OUT = path.join(OUT_DIR, 'directives.json');

// Maps a bare directive name (no leading `@`) parsed out of
// relay-extensions.graphql to the id of the reference page that documents
// it (`/reference/graphql/<id>`). Every directive found in the source file
// must appear here or in directives-allowlist.json, or the script fails.
const PAGE_BY_NAME = {
  relay_test_operation: 'relay_test_operation',
  inline: 'inline',
  no_inline: 'no_inline',
  throwOnFieldError: 'throwOnFieldError',
  raw_response_type: 'raw_response_type',
  refetchable: 'refetchable',
  preloadable: '/reference/react-relay/loadQuery',
  relay: 'relay',
  match: 'module',
  module: 'module',
  connection: 'connection',
  stream_connection: 'stream',
  required: 'required',
  catch: 'catch',
  deleteRecord: 'edge-directives',
  deleteEdge: 'edge-directives',
  appendEdge: 'edge-directives',
  prependEdge: 'edge-directives',
  appendNode: 'edge-directives',
  prependNode: 'edge-directives',
  waterfall: 'waterfall',
  updatable: 'updatable',
  assignable: 'assignable',
  alias: 'alias',
};

// Directives that are not declared (or not fully declared) in
// relay-extensions.graphql, hardcoded because they are IR-special-cased
// (`@arguments`, `@argumentDefinitions`) or server-side schema directives
// (`@semanticNonNull`, `@fetchable`).
const HARDCODED_DIRECTIVES = [
  {
    name: 'arguments',
    args: [],
    locations: ['FRAGMENT_SPREAD'],
    description:
      'Passes argument values to a fragment spread, for arguments declared by that fragment with @argumentDefinitions. The argument shape is `name: value` for each fragment variable.',
    page: '/reference/graphql/argumentDefinitions',
  },
  {
    name: 'argumentDefinitions',
    args: [],
    locations: ['FRAGMENT_DEFINITION'],
    description:
      'Declares the local arguments a fragment accepts. Each argument is an object of the shape `{type: "TypeString", defaultValue: ..., provider: "..."}`.',
    page: '/reference/graphql/argumentDefinitions',
  },
  {
    name: 'semanticNonNull',
    args: [{name: 'levels', type: '[Int!]', default: null}],
    locations: ['FIELD_DEFINITION'],
    description:
      'A server schema directive (part of the Apollo Nullability working spec) marking a field as non-null in the semantic sense: it is only null when a field error occurs. Relay reads it via @throwOnFieldError / @catch to generate non-null types.',
    page: '/reference/graphql/semanticNonNull',
  },
  {
    name: 'fetchable',
    args: [{name: 'field_name', type: 'String', default: null}],
    locations: ['OBJECT'],
    description:
      'A server schema directive marking a type as fetchable by a single field, letting the compiler generate fetch_<Type>(<field_name>: ID!): <Type> refetch queries. See @refetchable(preferFetchable: true).',
    page: '/reference/graphql/fetchable',
  },
];

/**
 * Splits the source into a sequence of top-level blocks (one per SDL
 * declaration), keeping the `"""..."""` doc comment that directly precedes
 * each `directive @name` declaration.
 */
function parseDirectives(source) {
  const directiveRegex = /directive\s+@(\w+)/g;
  const directives = [];
  let match;
  while ((match = directiveRegex.exec(source)) !== null) {
    const name = match[1];
    const start = match.index;
    // Text starting at `@name`, i.e. right after the `directive ` keyword.
    const atName = source.slice(start + 'directive '.length);

    const stmtEnd = findStatementEnd(atName);
    const stmt = atName.slice(0, stmtEnd);

    // Extract the doc comment immediately above this directive, if any.
    const description = extractDocComment(source, start);

    const {args, locations} = parseDirectiveStatement(stmt);

    directives.push({name, args, locations, description});
  }
  return directives;
}

/**
 * Given text starting at `@name`, returns the index just past the end of
 * the full declaration (through the location list).
 */
function findStatementEnd(text) {
  let cursor;
  const parenStart = findTopLevelParen(text);
  if (parenStart !== -1) {
    let depth = 0;
    for (cursor = parenStart; cursor < text.length; cursor++) {
      const ch = text[cursor];
      if (ch === '(') depth++;
      else if (ch === ')') {
        depth--;
        if (depth === 0) {
          cursor++;
          break;
        }
      }
    }
  } else {
    // No argument list: advance past the bare `@name`.
    cursor = 1;
    while (cursor < text.length && /\w/.test(text[cursor])) cursor++;
  }
  // From `cursor`, consume optional `repeatable` and the `on A | B | C`
  // clause, up to (but not including) the next blank line / `directive` /
  // end of declaration.
  const rest = text.slice(cursor);
  const endMatch = rest.match(/\n\s*\n|\ndirective\s|\n"""|\n#|\nenum\s|\nscalar\s|$/);
  const end = endMatch ? cursor + endMatch.index : text.length;
  return end;
}

/**
 * Given text starting at `@name`, returns the index of the `(` that opens
 * this directive's argument list, or -1 if it has no arguments.
 */
function findTopLevelParen(text) {
  const nameMatch = text.match(/^@(\w+)/);
  if (!nameMatch) return -1;
  const idx = nameMatch[0].length;
  return text[idx] === '(' ? idx : -1;
}

function parseDirectiveStatement(stmt) {
  // Arguments, if any.
  let args = [];
  const parenStart = findTopLevelParen(stmt);
  if (parenStart !== -1) {
    let depth = 0;
    let end = parenStart;
    for (; end < stmt.length; end++) {
      const ch = stmt[end];
      if (ch === '(') depth++;
      else if (ch === ')') {
        depth--;
        if (depth === 0) break;
      }
    }
    const body = stmt.slice(parenStart + 1, end);
    args = parseArgs(body);
  }

  // Locations: everything after `on `.
  const onMatch = stmt.match(/\bon\s+([\s\S]*)$/);
  const locations = onMatch
    ? onMatch[1]
        .split('|')
        .map(s => s.trim())
        .filter(Boolean)
    : [];

  return {args, locations};
}

/**
 * Parses a directive's argument list body into `{name, type, default}`
 * entries. Handles multi-line lists and strips `@static` annotations from
 * the type/default.
 */
function parseArgs(body) {
  // Split top-level on commas or newlines, respecting bracket nesting
  // ([Int!]) and string literals.
  const entries = [];
  let depth = 0;
  let current = '';
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '[' || ch === '(') depth++;
    if (ch === ']' || ch === ')') depth--;
    if ((ch === ',' || ch === '\n') && depth === 0) {
      if (current.trim()) entries.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) entries.push(current.trim());

  return entries
    .map(entry => {
      // Strip trailing `@static` (and anything after it, e.g. `@static`).
      const cleaned = entry.replace(/@static\b/g, '').trim();
      const nameMatch = cleaned.match(/^(\w+)\s*:\s*/);
      if (!nameMatch) return null;
      const name = nameMatch[1];
      let rest = cleaned.slice(nameMatch[0].length).trim();
      let def = null;
      const eqIdx = rest.indexOf('=');
      let type;
      if (eqIdx !== -1) {
        type = rest.slice(0, eqIdx).trim();
        def = rest.slice(eqIdx + 1).trim();
      } else {
        type = rest.trim();
      }
      return {name, type, default: def};
    })
    .filter(Boolean);
}

/**
 * Returns the first paragraph of the `"""..."""` doc comment immediately
 * preceding `declStart` in `source`, with a leading
 * "(Relay only)"/"(Relay Only)"/"(Relay Only - internal)" marker line and
 * blank lines stripped. Returns "" if there is no doc comment directly
 * above (allowing a run of blank lines and `#` line comments in between).
 */
function extractDocComment(source, declStart) {
  const before = source.slice(0, declStart);
  // Walk backwards over blank lines and `#`-comment lines.
  const lines = before.split('\n');
  let i = lines.length - 1;
  // Last line is usually '' due to trailing newline before declStart's line;
  // trim trailing blank/comment lines.
  while (i >= 0 && (lines[i].trim() === '' || lines[i].trim().startsWith('#'))) {
    i--;
  }
  if (i < 0 || lines[i].trim() !== '"""') {
    return '';
  }
  const docEnd = i;
  let j = docEnd - 1;
  const docLines = [];
  while (j >= 0 && lines[j].trim() !== '"""') {
    docLines.push(lines[j]);
    j--;
  }
  if (j < 0) return '';
  docLines.reverse();

  // Strip leading blank lines and a "(Relay only)"/"(Relay Only)"/
  // "(Relay Only - internal)" marker line.
  let start = 0;
  while (start < docLines.length && docLines[start].trim() === '') start++;
  if (start < docLines.length && /^\(Relay [Oo]nly.*\)$/.test(docLines[start].trim())) {
    start++;
  }
  while (start < docLines.length && docLines[start].trim() === '') start++;

  // Take lines up to the next blank line (the first paragraph).
  const paragraph = [];
  for (let k = start; k < docLines.length; k++) {
    if (docLines[k].trim() === '') break;
    paragraph.push(docLines[k].trim());
  }
  return paragraph.join(' ').trim();
}

function main() {
  const source = fs.readFileSync(SOURCE, 'utf8');
  const allowlist = JSON.parse(fs.readFileSync(ALLOWLIST_PATH, 'utf8')).directives || {};

  const parsed = parseDirectives(source);

  const unmapped = [];
  const rows = [];
  for (const d of parsed) {
    const atName = `@${d.name}`;
    if (allowlist[atName]) {
      continue;
    }
    const pageId = PAGE_BY_NAME[d.name];
    if (!pageId) {
      unmapped.push(atName);
      continue;
    }
    rows.push({
      name: d.name,
      args: d.args,
      locations: d.locations,
      description: d.description,
      page: pageId.startsWith('/') ? pageId : `/reference/graphql/${pageId}`,
    });
  }

  if (unmapped.length > 0) {
    console.error(
      `gen-directives-index: found ${unmapped.length} directive(s) in relay-extensions.graphql ` +
        `that are neither mapped to a doc page nor listed in directives-allowlist.json:\n` +
        unmapped.map(n => `  ${n}`).join('\n') +
        `\n\nEither add a page mapping in scripts/gen-directives-index.js (PAGE_BY_NAME) or ` +
        `an entry (with a reason) in scripts/directives-allowlist.json.`,
    );
    process.exit(1);
  }

  for (const hardcoded of HARDCODED_DIRECTIVES) {
    rows.push(hardcoded);
  }

  rows.sort((a, b) => a.name.localeCompare(b.name));

  fs.mkdirSync(OUT_DIR, {recursive: true});
  fs.writeFileSync(OUT, JSON.stringify(rows, null, 2) + '\n');
  console.log(`✓ wrote ${path.relative(process.cwd(), OUT)} (${rows.length} directives)`);
}

main();
