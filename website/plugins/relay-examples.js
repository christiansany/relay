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

// Docusaurus plugin that packages website/examples/<name> into JSON files
// consumed by <RelaySandbox name="..."/>. Each example becomes one lazily
// loaded chunk; the shared runtime (_shared) is embedded as hidden files.
//
// Output (in .docusaurus/relay-examples/default/):
//   <name>.json  { name, title, description, files: {"/App.tsx": {code, hidden, active}}, deps }
//   index.js     export default { "<name>": () => import("./<name>.json") }

const fs = require('fs');
const path = require('path');

const SANDPACK_TEMPLATE_FILES = new Set(['/index.tsx', '/App.tsx', '/styles.css']);

function readDirRecursive(dir, base = dir) {
  const out = {};
  if (!fs.existsSync(dir)) return out;
  fs.readdirSync(dir).forEach(name => {
    const abs = path.join(dir, name);
    const stat = fs.statSync(abs);
    if (stat.isDirectory()) {
      Object.assign(out, readDirRecursive(abs, base));
    } else {
      out['/' + path.relative(base, abs).split(path.sep).join('/')] = fs.readFileSync(abs, 'utf8');
    }
  });
  return out;
}

module.exports = function relayExamplesPlugin(context, options = {}) {
  const examplesDir = path.resolve(context.siteDir, options.path || 'examples');
  const versions = options.versions || {};

  return {
    name: 'relay-examples',

    getPathsToWatch() {
      return [path.join(examplesDir, '**/*')];
    },

    async loadContent() {
      const shared = readDirRecursive(path.join(examplesDir, '_shared'));
      const names = fs
        .readdirSync(examplesDir)
        .filter(n => !n.startsWith('_') && !n.startsWith('.') && fs.statSync(path.join(examplesDir, n)).isDirectory());
      const examples = names.map(name => {
        const dir = path.join(examplesDir, name);
        const own = readDirRecursive(dir);
        let meta = {};
        if (own['/example.json']) {
          meta = JSON.parse(own['/example.json']);
          delete own['/example.json'];
        }
        const files = {};
        // shared runtime, hidden
        Object.entries(shared).forEach(([file, code]) => {
          if (file === '/schema.graphql' || file === '/globals.d.ts') return;
          const target = file === '/index.tsx' || file === '/styles.css' ? file : '/_shared' + file;
          files[target] = {code, hidden: true};
        });
        // Sandpack's react-ts template expects /index.tsx; ours lives in _shared.
        files['/index.tsx'] = {code: shared['/index.tsx'], hidden: true};
        files['/styles.css'] = {code: shared['/styles.css'], hidden: true};
        Object.entries(own).forEach(([file, code]) => {
          const hidden = file.startsWith('/__generated__/') || (meta.hidden || []).includes(file.replace(/^\//, ''));
          // On disk the shared runtime is a sibling folder (../_shared); in
          // the sandbox it sits next to the example files (./_shared).
          files[file] = {code: code.replace(/(['"])\.\.\/_shared\//g, '$1./_shared/'), hidden};
        });
        const active = meta.active ? '/' + meta.active.replace(/^\//, '') : '/App.tsx';
        if (files[active]) files[active].active = true;
        return {
          name,
          title: meta.title || name,
          description: meta.description || '',
          active,
          files,
          dependencies: {
            react: versions.react || '^18.3.1',
            'react-dom': versions.react || '^18.3.1',
            'react-relay': versions.relay || '^21.0.1',
            'relay-runtime': versions.relay || '^21.0.1',
            graphql: versions.graphql || '^16.9.0',
          },
        };
      });
      return {examples};
    },

    async contentLoaded({content, actions}) {
      const {createData, setGlobalData} = actions;
      const index = [];
      for (const example of content.examples) {
        await createData(`${example.name}.json`, JSON.stringify(example));
        index.push(`  ${JSON.stringify(example.name)}: () => import(${JSON.stringify(`./${example.name}.json`)}),`);
      }
      await createData('index.js', `export default {\n${index.join('\n')}\n};\n`);
      setGlobalData({
        names: content.examples.map(e => e.name),
      });
    },
  };
};
