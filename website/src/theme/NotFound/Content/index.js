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
import Heading from '@theme/Heading';
import styles from './styles.module.css';

export default function NotFoundContent({className}) {
  return (
    <main className={clsx(styles.main, className)}>
      <span className="rd-label">404</span>
      <Heading as="h1" className={styles.title}>
        Page not found
      </Heading>
      <p className={styles.text}>
        We could not find what you were looking for. If you followed a link here, the page may have moved or been
        removed.
      </p>
      <div className={styles.links}>
        <Link className="rd-button rd-button--primary" to="/docs/">
          Learn Relay
        </Link>
        <Link className="rd-button rd-button--secondary" to="/docs/api-reference/relay-environment-provider/">
          API Reference
        </Link>
        <Link className="rd-button rd-button--secondary" to="/help">
          Get help
        </Link>
      </div>
      <p className={styles.hint}>
        Tip: press <kbd>⌘</kbd> <kbd>K</kbd> to search the docs.
      </p>
    </main>
  );
}
