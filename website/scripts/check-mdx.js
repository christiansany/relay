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

// Fast MDX syntax + frontmatter check for docs files, without a full
// Docusaurus build. Usage: node scripts/check-mdx.js [files or dirs...]
// (defaults to website/docs). Exit code 1 on any error. --strict also
// fails Learn/Reference pages without a description.

const fs = require('fs');
const path = require('path');

const DOCS = path.resolve(__dirname, '..', 'docs');

async function main() {
  const {compile} = await import('@mdx-js/mdx');
  const remarkFrontmatter = (await import('remark-frontmatter')).default;
  const strict = process.argv.includes('--strict');
  const args = process.argv.slice(2).filter(a => a !== '--strict');
  const targets = args.length ? args : [DOCS];
  const files = [];
  const walk = p => {
    const abs = path.resolve(p);
    if (fs.statSync(abs).isDirectory()) {
      fs.readdirSync(abs).forEach(f => walk(path.join(abs, f)));
    } else if (/\.mdx?$/.test(abs)) {
      files.push(abs);
    }
  };
  targets.forEach(walk);
  let errors = 0;
  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8');
    const rel = path.relative(process.cwd(), file);
    const isPartial = path.basename(file).startsWith('_');
    if (!isPartial && file.startsWith(DOCS) && !path.basename(file).startsWith('FbFake')) {
      const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!fm) {
        console.error(`✗ ${rel}: missing frontmatter`);
        errors++;
      } else {
        for (const key of ['id', 'title', 'slug']) {
          if (!new RegExp(`^${key}:`, 'm').test(fm[1])) {
            console.error(`✗ ${rel}: frontmatter missing "${key}"`);
            errors++;
          }
        }
        if (!/^description:/m.test(fm[1])) {
          if (strict && /\/docs\/(learn|reference)\//.test(file)) {
            console.error(`✗ ${rel}: missing description (required for Learn/Reference pages)`);
            errors++;
          } else {
            console.warn(`! ${rel}: no description (needed for SEO/search)`);
          }
        }
      }
    }
    try {
      // Docusaurus adds explicit heading ids ("## Title {#id}") via its own
      // remark plugin; strip them so plain MDX does not see an expression.
      const prepared = src.replace(/^(#{1,6} .*?)\s*\{#[\w.-]+\}\s*$/gm, '$1');
      await compile(prepared, {
        remarkPlugins: [remarkFrontmatter],
        format: 'mdx',
        providerImportSource: '@mdx-js/react',
      });
    } catch (e) {
      console.error(`✗ ${rel}: ${e.message}`);
      errors++;
    }
  }
  if (errors) {
    console.error(`\n${errors} error(s) in ${files.length} files`);
    process.exit(1);
  }
  console.log(`✓ ${files.length} MDX files compile`);
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
