/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Sandpack themes mapped onto the relay.dev tokens (react.dev sandpack.css).
const fontBody = "'Inter Variable', Inter, -apple-system, ui-sans-serif, system-ui, sans-serif";
const fontMono = "'Source Code Pro', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export const sandpackThemeLight = {
  colors: {
    surface1: '#ffffff',
    surface2: '#ebecf0',
    surface3: '#f6f7f9',
    clickable: '#5e687e',
    base: '#404756',
    disabled: '#bcc1cd',
    hover: '#23272f',
    accent: '#c25500',
    error: '#a6423a',
    errorSurface: '#faf1f0',
  },
  syntax: {
    plain: '#24292e',
    comment: {color: '#6a737d', fontStyle: 'italic'},
    keyword: '#d73a49',
    tag: '#22863a',
    punctuation: '#24292e',
    definition: '#6f42c1',
    property: '#005cc5',
    static: '#032f62',
    string: '#032f62',
  },
  font: {
    body: fontBody,
    mono: fontMono,
    size: '14px',
    lineHeight: '22px',
  },
};

export const sandpackThemeDark = {
  colors: {
    surface1: '#16181d',
    surface2: '#343a46',
    surface3: '#23272f',
    clickable: '#99a1b3',
    base: '#ebecf0',
    disabled: '#5e687e',
    hover: '#f6f7f9',
    accent: '#ff8c42',
    error: '#d07d77',
    errorSurface: 'rgba(113, 45, 40, 0.3)',
  },
  syntax: {
    plain: '#ffffff',
    comment: {color: '#757575', fontStyle: 'italic'},
    keyword: '#77b7d7',
    tag: '#dfab5c',
    punctuation: '#ffffff',
    definition: '#86d9ca',
    property: '#77b7d7',
    static: '#c64640',
    string: '#977cdc',
  },
  font: {
    body: fontBody,
    mono: fontMono,
    size: '14px',
    lineHeight: '22px',
  },
};
