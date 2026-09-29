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
import Link from '@docusaurus/Link';
import {useCurrentSidebarCategory} from '@docusaurus/plugin-content-docs/client';
import {IconNavArrow} from '../icons';
import styles from './Structure.module.css';

// ---------------------------------------------------------------------------
// <Intro>: the 20px lead paragraph(s) right after the title.
// ---------------------------------------------------------------------------
export function Intro({children, className}) {
  return <div className={clsx('rd-intro', styles.intro, className)}>{children}</div>;
}

// ---------------------------------------------------------------------------
// <YouWillLearn> and <YouWillLearn isChapter>: the "You will learn" card.
// The chapter variant renders one card per child page of the current sidebar
// category when no children are given.
// ---------------------------------------------------------------------------
export function YouWillLearn({children, isChapter = false, title}) {
  const heading = title ?? (isChapter ? 'In this chapter' : 'You will learn');
  return (
    <SimpleCallout title={heading} className={styles.youWillLearn}>
      {children ?? (isChapter ? <ChapterCards /> : null)}
    </SimpleCallout>
  );
}

export function YouWillLearnCard({title, path, children}) {
  return (
    <div className={styles.learnCard}>
      <h4 className={styles.learnCardTitle}>{title}</h4>
      <div className={styles.learnCardBody}>{children}</div>
      {path && (
        <Link className={clsx('rd-button rd-button--secondary rd-button--sm', styles.learnCardLink)} to={path}>
          Read more <IconNavArrow displayDirection="right" />
        </Link>
      )}
    </div>
  );
}

function ChapterCards() {
  let category = null;
  try {
    category = useCurrentSidebarCategory();
  } catch (e) {
    category = null;
  }
  if (!category) {
    return null;
  }
  const items = category.items.filter(item => item.type === 'link' || item.type === 'category');
  return (
    <div className={styles.chapterGrid}>
      {items.map(item => (
        <YouWillLearnCard key={item.href ?? item.label} title={item.label} path={item.href}>
          {item.description ? <p>{item.description}</p> : null}
        </YouWillLearnCard>
      ))}
    </div>
  );
}

export function SimpleCallout({title, children, className}) {
  return (
    <div className={clsx('rd-simple-callout', styles.simpleCallout, className)}>
      {title ? <h3 className={styles.simpleCalloutTitle}>{title}</h3> : null}
      <div className={styles.simpleCalloutBody}>{children}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// <Recap>
// ---------------------------------------------------------------------------
export function Recap({children, title = 'Recap'}) {
  return (
    <section className={clsx('rd-recap', styles.recap)}>
      <h2 className={styles.recapTitle} id="recap">
        {title}
      </h2>
      <div className={styles.recapBody}>{children}</div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// <LearnMore path="...">: "Ready to learn this topic?" card.
// ---------------------------------------------------------------------------
export function LearnMore({children, path, title = 'Ready to learn this topic?'}) {
  return (
    <section className={clsx('rd-learn-more', styles.learnMore)}>
      <div>
        <h3 className={styles.learnMoreTitle}>{title}</h3>
        <div className={styles.learnMoreBody}>{children}</div>
      </div>
      {path ? (
        <Link className="rd-button rd-button--primary" to={path}>
          Read More <IconNavArrow displayDirection="right" />
        </Link>
      ) : null}
    </section>
  );
}

// ---------------------------------------------------------------------------
// <ReadBlogPost path>
// ---------------------------------------------------------------------------
export function ReadBlogPost({path, children = 'Read Post'}) {
  return (
    <Link className="rd-button rd-button--secondary rd-button--sm" to={path}>
      {children} <IconNavArrow displayDirection="right" />
    </Link>
  );
}

// ---------------------------------------------------------------------------
// <Tag>: difficulty / status badge.
// ---------------------------------------------------------------------------
export function Tag({children, tag, className}) {
  const value = tag ?? children;
  return <span className={clsx('rd-tag', `rd-tag--${value}`, className)}>{value}</span>;
}

export function ExperimentalBadge({title = 'Experimental only'}) {
  return <span className="rd-tag rd-tag--experimental" title={title}>Experimental</span>;
}
export function CanaryBadge({title = 'Canary only'}) {
  return <span className="rd-tag rd-tag--neutral" title={title}>Canary</span>;
}
export function NextMajorBadge() {
  return <span className="rd-tag rd-tag--neutral">Next major</span>;
}

// ---------------------------------------------------------------------------
// Layout helpers
// ---------------------------------------------------------------------------
export function FullWidth({children}) {
  return <div className="rd-full-width">{children}</div>;
}
export function MaxWidth({children}) {
  return <div className={styles.maxWidth}>{children}</div>;
}
