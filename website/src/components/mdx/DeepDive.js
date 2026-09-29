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
import clsx from 'clsx';
import {IconDeepDive, IconChevron} from '../icons';
import styles from './DeepDive.module.css';

// Mirrors react.dev's ExpandableExample (type="DeepDive"): a collapsible gray
// card. The first `####` heading inside is used as the title; the rest is the
// body, hidden until expanded.
export function DeepDive({children, title, defaultOpen = false, excerpt}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const kids = React.Children.toArray(children);
  let heading = title;
  let body = kids;
  if (heading == null && kids.length > 0) {
    const first = kids[0];
    const type = first && first.props ? first.props.mdxType || first.type : null;
    const tag = typeof type === 'string' ? type : first?.props?.as ?? null;
    if (
      tag === 'h4' ||
      tag === 'h3' ||
      tag === 'h5' ||
      (typeof first.type === 'function' && /^h[2-6]$/.test(first.props?.as ?? ''))
    ) {
      heading = first;
      body = kids.slice(1);
    }
  }
  const id = React.useId();
  return (
    <details
      className={clsx('rd-deep-dive', styles.deepDive)}
      open={open}
      onToggle={e => setOpen(e.currentTarget.open)}>
      <summary className={styles.summary} aria-controls={id}>
        <div className={styles.label}>
          <IconDeepDive /> Deep Dive
        </div>
        <div className={styles.title}>{heading}</div>
        {excerpt ? <div className={styles.excerpt}>{excerpt}</div> : null}
        <span className={clsx('rd-button rd-button--secondary rd-button--sm', styles.toggle)}>
          <IconChevron direction={open ? 'up' : 'down'} />
          {open ? 'Hide Details' : 'Show Details'}
        </span>
      </summary>
      <div id={id} className={styles.body}>
        {body}
      </div>
    </details>
  );
}

export default DeepDive;
