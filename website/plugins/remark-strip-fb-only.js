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

// The Meta-internal sync replaces internal-only content with "// @fb-only"
// placeholder lines. Outside of import blocks those lines would render as
// text on the public site; this remark plugin removes such paragraphs.
module.exports = function remarkStripFbOnly() {
  return tree => {
    const visit = node => {
      if (!node.children) {
        return;
      }
      node.children = node.children.filter(child => {
        if (child.type === 'paragraph' && child.children) {
          const text = child.children
            .map(c => (c.type === 'text' ? c.value : c.type === 'break' ? '\n' : 'x'))
            .join('')
            .trim();
          if (text && text.split('\n').every(line => line.trim() === '// @fb-only')) {
            return false;
          }
        }
        visit(child);
        return true;
      });
    };
    visit(tree);
  };
};
