/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Page heading area (react.dev PageHeading.tsx): h1, tag badge, version
// badge and a "Copy page" button that copies the page's Markdown source.
import * as React from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Heading from '@theme/Heading';
import MDXContent from '@theme/MDXContent';
import {IconCopy, IconCanary, IconExperimental} from '@site/src/components/icons';
import styles from './styles.module.css';

function useSyntheticTitle() {
  const {metadata, frontMatter, contentTitle} = useDoc();
  const shouldRender = !frontMatter.hide_title && typeof contentTitle === 'undefined';
  if (!shouldRender) {
    return null;
  }
  return metadata.title;
}

function CopyPageButton() {
  const {metadata} = useDoc();
  const [state, setState] = React.useState('idle');
  const onClick = async () => {
    try {
      const path = metadata.permalink.replace(/\/$/, '') || '/index';
      const res = await fetch(`${path}.md`, {headers: {Accept: 'text/markdown, text/plain'}});
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const text = await res.text();
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch (e) {
      // Fallback: copy the rendered article text.
      try {
        const article = document.querySelector('article .markdown');
        await navigator.clipboard.writeText(article ? article.innerText : window.location.href);
        setState('copied');
      } catch (err) {
        setState('error');
      }
    }
    setTimeout(() => setState('idle'), 2000);
  };
  return (
    <button type="button" className={clsx('rd-button rd-button--outline rd-button--sm', styles.copy)} onClick={onClick}>
      <IconCopy width={16} height={16} />
      {state === 'copied' ? 'Copied!' : state === 'error' ? 'Copy failed' : 'Copy page'}
    </button>
  );
}

export function PageBadges() {
  const {frontMatter} = useDoc();
  const custom = frontMatter.sidebar_custom_props ?? {};
  const tag = frontMatter.tag ?? custom.tag;
  const version = frontMatter.version ?? custom.version;
  if (!tag && !version) {
    return null;
  }
  return (
    <span className={styles.badges}>
      {tag ? <span className={clsx('rd-tag', `rd-tag--${tag}`)}>{tag}</span> : null}
      {version === 'experimental' ? (
        <span className="rd-tag rd-tag--experimental" title="This API is experimental and may change">
          <IconExperimental width={14} height={14} /> Experimental
        </span>
      ) : null}
      {version === 'canary' ? (
        <span className="rd-tag rd-tag--neutral" title="Available in the latest release only">
          <IconCanary width={14} height={14} /> Canary
        </span>
      ) : null}
      {version === 'deprecated' ? <span className="rd-tag rd-tag--deprecated">Deprecated</span> : null}
    </span>
  );
}

export default function DocItemContent({children}) {
  const syntheticTitle = useSyntheticTitle();
  return (
    <div className={clsx(ThemeClassNames.docs.docMarkdown, 'markdown')}>
      <header className={styles.header}>
        {syntheticTitle ? (
          <Heading as="h1" className={styles.title}>
            {syntheticTitle}
            <PageBadges />
          </Heading>
        ) : (
          <span />
        )}
        <CopyPageButton />
      </header>
      <MDXContent>{children}</MDXContent>
    </div>
  );
}
