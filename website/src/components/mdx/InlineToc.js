/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

import * as React from 'react';
import TOCInline from '@theme/TOCInline';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import styles from './InlineToc.module.css';

// <InlineToc />: react.dev reference pages render the page outline inline
// right after the intro.
export function InlineToc({minHeadingLevel = 2, maxHeadingLevel = 3}) {
  let toc = [];
  try {
    toc = useDoc().toc;
  } catch (e) {
    return null;
  }
  if (!toc || toc.length === 0) {
    return null;
  }
  return (
    <nav className={styles.inlineToc} aria-label="On this page">
      <TOCInline toc={toc} minHeadingLevel={minHeadingLevel} maxHeadingLevel={maxHeadingLevel} />
    </nav>
  );
}
