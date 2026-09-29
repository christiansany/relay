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

// Writes the Markdown source of every current doc to build/<permalink>.md
// (react.dev pattern; used by the "Copy page" button) and a build/llms.txt
// manifest listing every section and page for LLM consumption.

const fs = require('fs');
const path = require('path');

function stripFrontmatterTitle(src) {
  return src;
}

module.exports = function rawMarkdownPlugin(context) {
  let docs = [];
  let sidebars = {};
  return {
    name: 'relay-raw-markdown',

    allContentLoaded({allContent}) {
      const docsContent = allContent['docusaurus-plugin-content-docs']?.default;
      if (!docsContent) return;
      const version = docsContent.loadedVersions.find(v => v.versionName === 'current') ?? docsContent.loadedVersions[0];
      if (!version) return;
      docs = version.docs
        .filter(d => !d.unlisted)
        .map(d => ({
          permalink: d.permalink,
          title: d.title,
          description: d.description,
          source: d.source, // @site/docs/...
          sidebar: d.sidebar,
        }));
      sidebars = version.sidebars || {};
    },

    async postBuild({outDir, siteConfig}) {
      if (docs.length === 0) return;
      const siteDir = context.siteDir;
      let written = 0;
      for (const doc of docs) {
        const rel = doc.source.replace(/^@site\//, '');
        const abs = path.join(siteDir, rel);
        if (!fs.existsSync(abs)) continue;
        const src = fs.readFileSync(abs, 'utf8');
        const target = path.join(outDir, doc.permalink.replace(/\/$/, '') + '.md');
        fs.mkdirSync(path.dirname(target), {recursive: true});
        fs.writeFileSync(target, stripFrontmatterTitle(src));
        written++;
      }
      const url = siteConfig.url.replace(/\/$/, '');
      const bySidebar = {learn: [], reference: [], community: []};
      docs.forEach(d => {
        (bySidebar[d.sidebar] ?? (bySidebar[d.sidebar] = [])).push(d);
      });
      const lines = [
        `# ${siteConfig.title}`,
        '',
        `> ${siteConfig.tagline} Relay is a GraphQL client for React with an ahead-of-time compiler and a normalized store.`,
        '',
        'Every page below is also available as Markdown by appending `.md` to its URL.',
        '',
      ];
      const sectionTitles = {learn: 'Learn', reference: 'API Reference', community: 'Community'};
      Object.entries(bySidebar).forEach(([key, list]) => {
        if (list.length === 0) return;
        lines.push(`## ${sectionTitles[key] ?? key}`, '');
        list.forEach(d => {
          const desc = d.description ? `: ${String(d.description).replace(/\s+/g, ' ').trim()}` : '';
          lines.push(`- [${d.title}](${url}${d.permalink.replace(/\/$/, '')}.md)${desc}`);
        });
        lines.push('');
      });
      fs.writeFileSync(path.join(outDir, 'llms.txt'), lines.join('\n'));
      console.log(`[relay-raw-markdown] wrote ${written} .md files and llms.txt`);
    },
  };
};
