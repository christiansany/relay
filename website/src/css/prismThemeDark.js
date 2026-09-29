/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * Dark Prism theme matching react.dev's CodeBlock colors
 * (see research/02 §4).
 */

'use strict';

module.exports = {
  plain: {
    color: '#ffffff',
    backgroundColor: '#16181d',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: {color: '#757575'},
    },
    {
      types: ['namespace'],
      style: {opacity: 0.7},
    },
    {
      types: ['keyword', 'operator', 'atrule', 'important'],
      style: {color: '#77b7d7'},
    },
    {
      types: ['tag', 'selector', 'inserted'],
      style: {color: '#dfab5c'},
    },
    {
      types: ['function', 'class-name', 'function-variable', 'definition'],
      style: {color: '#86d9ca'},
    },
    {
      types: ['property', 'attr-name', 'variable', 'constant', 'builtin', 'symbol', 'boolean', 'number', 'entity', 'url'],
      style: {color: '#77b7d7'},
    },
    {
      types: ['string', 'attr-value', 'char', 'regex', 'template-string'],
      style: {color: '#977cdc'},
    },
    {
      types: ['punctuation'],
      style: {color: '#ffffff'},
    },
    {
      types: ['deleted'],
      style: {color: '#c64640'},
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
