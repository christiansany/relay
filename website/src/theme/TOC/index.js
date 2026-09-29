/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Right-hand "ON THIS PAGE" table of contents (react.dev Toc.tsx).
import * as React from 'react';
import clsx from 'clsx';
import TOCItems from '@theme/TOCItems';
import styles from './styles.module.css';

const LINK_CLASS_NAME = 'table-of-contents__link toc-highlight';
const LINK_ACTIVE_CLASS_NAME = 'table-of-contents__link--active';

export default function TOC({className, ...props}) {
  return (
    <div className={clsx(styles.tableOfContents, 'thin-scrollbar', className)}>
      <span className="rd-toc-title">On this page</span>
      <ul className={clsx('table-of-contents', 'rd-toc-overview')}>
        <li>
          <a href="#" className="table-of-contents__link" onClick={scrollTop}>
            Overview
          </a>
        </li>
      </ul>
      <TOCItems {...props} linkClassName={LINK_CLASS_NAME} linkActiveClassName={LINK_ACTIVE_CLASS_NAME} />
    </div>
  );
}

function scrollTop(e) {
  if (typeof window === 'undefined') {
    return;
  }
  e.preventDefault();
  window.scrollTo({top: 0, behavior: 'smooth'});
  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}
