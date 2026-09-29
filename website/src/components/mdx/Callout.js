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
import {
  IconNote,
  IconPitfall,
  IconWarning,
  IconCanary,
  IconExperimental,
} from '../icons';
import styles from './Callout.module.css';

// Mirrors react.dev's ExpandableCallout: Note / Pitfall / Deprecated / Wip /
// Canary / Experimental / Major. `type` selects colors + icon + default title.
const VARIANTS = {
  note: {title: 'Note', Icon: IconNote, className: styles.note},
  pitfall: {title: 'Pitfall', Icon: IconPitfall, className: styles.pitfall},
  deprecated: {
    title: 'Deprecated',
    Icon: IconWarning,
    className: styles.deprecated,
  },
  wip: {title: 'Under Construction', Icon: IconNote, className: styles.wip},
  canary: {title: 'Canary', Icon: IconCanary, className: styles.canary},
  experimental: {
    title: 'Experimental Feature',
    Icon: IconExperimental,
    className: styles.experimental,
  },
  major: {title: 'New in Relay', Icon: IconCanary, className: styles.major},
  info: {title: 'Note', Icon: IconNote, className: styles.note},
};

export default function Callout({
  type = 'note',
  title,
  icon,
  children,
  className,
  compact = false,
}) {
  const variant = VARIANTS[type] ?? VARIANTS.note;
  const Icon = variant.Icon;
  const heading = title === undefined ? variant.title : title;
  return (
    <div
      className={clsx(
        'rd-callout',
        styles.callout,
        variant.className,
        compact && styles.compact,
        className,
      )}
      data-callout={type}>
      {heading !== null && heading !== false && (
        <h3 className={styles.heading}>
          <span className={styles.icon}>{icon ?? <Icon />}</span>
          {heading}
        </h3>
      )}
      <div className={styles.body}>{children}</div>
    </div>
  );
}

export function Note(props) {
  return <Callout type="note" {...props} />;
}
export function Pitfall(props) {
  return <Callout type="pitfall" {...props} />;
}
export function Deprecated(props) {
  return <Callout type="deprecated" {...props} />;
}
export function Wip(props) {
  return (
    <Callout type="wip" {...props}>
      {props.children ?? (
        <p>
          This page has not yet been rewritten for the new Relay docs. The
          content is accurate but may not follow the new structure.
        </p>
      )}
    </Callout>
  );
}
export function Canary(props) {
  return <Callout type="canary" {...props} />;
}
export function Experimental(props) {
  return <Callout type="experimental" {...props} />;
}
export function NextMajor(props) {
  return <Callout type="major" {...props} />;
}
