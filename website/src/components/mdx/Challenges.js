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
import {IconHint, IconSolution, IconChevron, IconNavArrow} from '../icons';
import styles from './Challenges.module.css';

// Mirrors react.dev's Challenges / Recipes. Each challenge is a `####`
// heading followed by its content; <Hint> and <Solution> are collapsible.
//
// <Challenges>
//   #### Fix the bug {/*fix-the-bug*/}
//   ...
//   <Solution>...</Solution>
// </Challenges>

function isHeading(node) {
  if (!node || !node.props) {
    return false;
  }
  const t = node.type;
  if (typeof t === 'string') {
    return /^h[2-6]$/.test(t);
  }
  const as = node.props.as;
  if (typeof as === 'string' && /^h[2-6]$/.test(as)) {
    return true;
  }
  return typeof node.props.mdxType === 'string' && /^h[2-6]$/.test(node.props.mdxType);
}

function splitChallenges(children) {
  const items = [];
  let current = null;
  React.Children.toArray(children).forEach(child => {
    if (isHeading(child)) {
      current = {heading: child, body: []};
      items.push(current);
    } else if (current) {
      current.body.push(child);
    } else {
      current = {heading: null, body: [child]};
      items.push(current);
    }
  });
  return items;
}

function headingText(node) {
  if (!node) {
    return '';
  }
  const c = node.props?.children;
  if (typeof c === 'string') {
    return c;
  }
  if (Array.isArray(c)) {
    return c.map(x => (typeof x === 'string' ? x : x?.props?.children ?? '')).join('');
  }
  return '';
}

export function Challenges({children, isRecipes = false, titleText, titleId, noTitle = false}) {
  const items = React.useMemo(() => splitChallenges(children), [children]);
  const [active, setActive] = React.useState(0);
  const total = items.length;
  const label = isRecipes ? 'Example' : 'Challenge';
  const title = titleText ?? (isRecipes ? 'Try out some examples' : 'Try out some challenges');
  const id = titleId ?? (isRecipes ? 'examples' : 'challenges');
  const current = items[active] ?? items[0];
  return (
    <section className={clsx('rd-challenges', styles.challenges, isRecipes && styles.recipes)}>
      {!noTitle && (
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
      )}
      {total > 1 && (
        <div className={styles.nav} role="tablist">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={clsx(styles.navItem, i === active && styles.navItemActive)}
              onClick={() => setActive(i)}>
              {label} {i + 1}: {headingText(item.heading) || `#${i + 1}`}
            </button>
          ))}
        </div>
      )}
      {current && (
        <div className={styles.body} role="tabpanel">
          {current.heading ? (
            <div className={styles.heading}>
              <span className={styles.count}>
                {label} {active + 1} of {total}
              </span>
              {current.heading}
            </div>
          ) : null}
          {current.body}
          {total > 1 && (
            <div className={styles.footer}>
              <button
                type="button"
                className="rd-button rd-button--secondary rd-button--sm"
                disabled={active === 0}
                onClick={() => setActive(a => Math.max(0, a - 1))}>
                <IconNavArrow displayDirection="left" /> Previous {label}
              </button>
              <button
                type="button"
                className="rd-button rd-button--primary rd-button--sm"
                disabled={active === total - 1}
                onClick={() => setActive(a => Math.min(total - 1, a + 1))}>
                Next {label} <IconNavArrow displayDirection="right" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export function Recipes(props) {
  return <Challenges {...props} isRecipes />;
}

function Collapsible({label, icon, children, open: openProp = false, showLabel, hideLabel}) {
  const [open, setOpen] = React.useState(openProp);
  return (
    <div className={clsx(styles.collapsible, open && styles.collapsibleOpen)}>
      <button type="button" className={styles.collapsibleButton} onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className={styles.collapsibleLabel}>
          {icon} {label}
        </span>
        <span className="rd-button rd-button--secondary rd-button--sm">
          <IconChevron direction={open ? 'up' : 'down'} /> {open ? hideLabel : showLabel}
        </span>
      </button>
      {open ? <div className={styles.collapsibleBody}>{children}</div> : null}
    </div>
  );
}

export function Hint({children}) {
  return (
    <Collapsible label="Hint" icon={<IconHint />} showLabel="Show hint" hideLabel="Hide hint">
      {children}
    </Collapsible>
  );
}

export function Solution({children}) {
  if (children == null) {
    // <Solution /> inside <Recipes>: the code itself is the solution.
    return null;
  }
  return (
    <Collapsible label="Solution" icon={<IconSolution />} showLabel="Show solution" hideLabel="Hide solution">
      {children}
    </Collapsible>
  );
}
