/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Support for react.dev's CodeStep meta syntax on fenced code blocks:
//   ```js [[1, 4, "age"], [2, 4, "setAge"], [3, 4, "42"]]
// Each triple is [step, lineNumber (1-based), "substring"]. The matching
// substrings are wrapped in <span class="rd-code-step rd-code-step--N">.
import * as React from 'react';

export const CodeStepsContext = React.createContext([]);

export function parseCodeSteps(metastring) {
  if (!metastring || metastring.indexOf('[[') === -1) {
    return [];
  }
  const start = metastring.indexOf('[[');
  const end = metastring.lastIndexOf(']]');
  if (end < start) {
    return [];
  }
  const raw = metastring.slice(start, end + 2);
  try {
    const parsed = JSON.parse(`[${raw.replace(/\]\s*,?\s*\[/g, '],[').replace(/^\[\[/, '[').replace(/\]\]$/, ']')}]`);
    return parsed
      .filter(t => Array.isArray(t) && t.length === 3)
      .map(([step, line, text]) => ({step: Number(step), line: Number(line), text: String(text)}));
  } catch (e) {
    return [];
  }
}

// Strip the [[...]] annotation so Docusaurus' own metastring parsing
// (title=, {1,3-4}, showLineNumbers) keeps working.
export function stripCodeSteps(metastring) {
  if (!metastring || metastring.indexOf('[[') === -1) {
    return metastring;
  }
  const start = metastring.indexOf('[[');
  const end = metastring.lastIndexOf(']]');
  if (end < start) {
    return metastring;
  }
  return (metastring.slice(0, start) + ' ' + metastring.slice(end + 2)).trim();
}

// Given the tokens of one line and the steps for that line, returns a new
// token list where matching substrings are split out and flagged.
export function applyStepsToLine(tokens, steps) {
  if (!steps || steps.length === 0) {
    return null;
  }
  const text = tokens.map(t => t.content).join('');
  const ranges = [];
  steps.forEach(({step, text: needle}) => {
    let from = 0;
    const idx = text.indexOf(needle, from);
    if (idx !== -1) {
      ranges.push({start: idx, end: idx + needle.length, step});
    }
  });
  if (ranges.length === 0) {
    return null;
  }
  ranges.sort((a, b) => a.start - b.start);
  const out = [];
  let pos = 0;
  tokens.forEach(token => {
    const tStart = pos;
    const tEnd = pos + token.content.length;
    pos = tEnd;
    // split the token at every range boundary inside it
    const cuts = new Set([tStart, tEnd]);
    ranges.forEach(r => {
      if (r.start > tStart && r.start < tEnd) cuts.add(r.start);
      if (r.end > tStart && r.end < tEnd) cuts.add(r.end);
    });
    const points = Array.from(cuts).sort((a, b) => a - b);
    for (let i = 0; i < points.length - 1; i++) {
      const s = points[i];
      const e = points[i + 1];
      const piece = token.content.slice(s - tStart, e - tStart);
      const range = ranges.find(r => s >= r.start && e <= r.end);
      out.push({...token, content: piece, step: range ? range.step : undefined});
    }
  });
  return out;
}
