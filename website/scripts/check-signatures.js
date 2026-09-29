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

// Checks that every public export of `relay-runtime` and `react-relay` has a
// reference page.
//
// Usage (from website/):
//   node scripts/check-signatures.js        # or: yarn check:signatures
//
// How it works: reads the `module.exports = { ... }` object literal at the
// bottom of packages/react-relay/index.js and packages/relay-runtime/index.js
// and extracts its top-level keys with a regex (ignoring keys starting with
// `__`, which are internal-only escape hatches like `__internal`). An export
// is considered "covered" if:
//   - some .mdx file under docs/reference/react-relay/ or
//     docs/reference/relay-runtime/ (searched recursively) contains a
//     heading line matching `### \`<name>` or `### <name>(`, or frontmatter
//     `title: <name>`; or
//   - the export name is listed in scripts/signature-allowlist.json under
//     "exports", with a reason explaining why it has no page (e.g. it's a
//     deprecated/legacy/internal API, or it is covered by another agent's
//     pages that are still in progress).
//
// Exits 1 and prints every uncovered export if any remain.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const WEBSITE = path.resolve(__dirname, '..');

const PACKAGES = [
  {
    name: 'relay-runtime',
    indexFile: path.join(ROOT, 'packages', 'relay-runtime', 'index.js'),
  },
  {
    name: 'react-relay',
    indexFile: path.join(ROOT, 'packages', 'react-relay', 'index.js'),
  },
];

const REFERENCE_DIRS = [
  path.join(WEBSITE, 'docs', 'reference', 'react-relay'),
  path.join(WEBSITE, 'docs', 'reference', 'relay-runtime'),
];

const ALLOWLIST_FILE = path.join(__dirname, 'signature-allowlist.json');

/**
 * Extracts the top-level keys of the object literal assigned to
 * `module.exports` at the end of an index.js file, e.g.
 *
 *   module.exports = {
 *     Environment: RelayModernEnvironment,
 *     createOperationDescriptor,
 *     ...
 *     __internal,
 *   };
 *
 * Each entry is either `key,` or `key: value,` (with an optional trailing
 * comment). Nested objects are not expected here (relay-runtime/react-relay
 * both export a flat object), so a simple line-oriented regex is enough.
 */
function extractExports(source, indexFile) {
  const match = source.match(/module\.exports\s*=\s*\{([\s\S]*?)\n\};?\s*$/m);
  if (!match) {
    throw new Error(
      `check-signatures: could not find "module.exports = { ... }" in ${indexFile}`,
    );
  }
  const body = match[1];
  const names = [];
  for (const rawLine of body.split('\n')) {
    // Strip line comments.
    const line = rawLine.replace(/\/\/.*$/, '').trim();
    if (line === '' || line.startsWith('//')) {
      continue;
    }
    // `key: value,` or `key,` (identifier only, optionally followed by a
    // colon and a value expression).
    const keyMatch = line.match(/^([A-Za-z_$][\w$]*)\s*(?::|,|$)/);
    if (!keyMatch) {
      continue;
    }
    const name = keyMatch[1];
    if (name.startsWith('__')) {
      continue;
    }
    names.push(name);
  }
  return names;
}

function listMdxFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) {
    return results;
  }
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listMdxFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.mdx')) {
      results.push(full);
    }
  }
  return results;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildCoverage() {
  const mdxFiles = REFERENCE_DIRS.flatMap(listMdxFiles);
  const fileContents = mdxFiles.map(file => ({
    file,
    content: fs.readFileSync(file, 'utf8'),
  }));
  return function isCovered(name) {
    const escaped = escapeRegExp(name);
    const headingBacktick = new RegExp(`^###\\s+\`${escaped}\\b`, 'm');
    const headingParen = new RegExp(`^###\\s+${escaped}\\(`, 'm');
    const frontmatterTitle = new RegExp(`^title:\\s*"?${escaped}"?\\s*$`, 'm');
    return fileContents.some(
      ({content}) =>
        headingBacktick.test(content) ||
        headingParen.test(content) ||
        frontmatterTitle.test(content),
    );
  };
}

function loadAllowlist() {
  if (!fs.existsSync(ALLOWLIST_FILE)) {
    return {};
  }
  const json = JSON.parse(fs.readFileSync(ALLOWLIST_FILE, 'utf8'));
  return json.exports || {};
}

function main() {
  const allowlist = loadAllowlist();
  const isCovered = buildCoverage();

  let uncovered = [];
  for (const pkg of PACKAGES) {
    const source = fs.readFileSync(pkg.indexFile, 'utf8');
    const names = extractExports(source, pkg.indexFile);
    for (const name of names) {
      if (isCovered(name)) {
        continue;
      }
      if (Object.prototype.hasOwnProperty.call(allowlist, name)) {
        continue;
      }
      uncovered.push({pkg: pkg.name, name});
    }
  }

  if (uncovered.length > 0) {
    console.error(
      `✗ ${uncovered.length} export(s) have no reference page and are not in scripts/signature-allowlist.json:\n`,
    );
    for (const {pkg, name} of uncovered) {
      console.error(`  - ${pkg}: ${name}`);
    }
    console.error(
      '\nAdd a `### \\`name(...)\\`` (or `### name(`) heading to the closest reference page, ' +
        'or add {"exports": {"name": "reason"}} to scripts/signature-allowlist.json.',
    );
    process.exit(1);
  }

  console.log(
    `✓ every public export of relay-runtime and react-relay is documented or allowlisted`,
  );
}

main();
