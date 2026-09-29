/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * Light Prism theme matching react.dev's CodeBlock colors
 * (GitHub-light derived, see research/02 §4).
 */

'use strict';

module.exports = {
  plain: {
    color: '#24292e',
    backgroundColor: '#ffffff',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: {color: '#6a737d'},
    },
    {
      types: ['namespace'],
      style: {opacity: 0.7},
    },
    {
      types: ['keyword', 'operator', 'atrule', 'important'],
      style: {color: '#d73a49'},
    },
    {
      types: ['tag', 'selector', 'inserted'],
      style: {color: '#22863a'},
    },
    {
      types: ['function', 'class-name', 'function-variable', 'definition'],
      style: {color: '#6f42c1'},
    },
    {
      types: ['property', 'attr-name', 'variable', 'constant', 'builtin', 'symbol', 'boolean', 'number', 'entity', 'url'],
      style: {color: '#005cc5'},
    },
    {
      types: ['string', 'attr-value', 'char', 'regex', 'template-string'],
      style: {color: '#032f62'},
    },
    {
      types: ['punctuation'],
      style: {color: '#24292e'},
    },
    {
      types: ['deleted'],
      style: {color: '#b31d28'},
    },
    {
      types: ['bold'],
      style: {fontWeight: 'bold'},
    },
    {
      types: ['italic'],
      style: {fontStyle: 'italic'},
    },
  ],
};
