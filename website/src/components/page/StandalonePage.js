/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Layout for pages outside the docs (Help, Users, Versions): a single
// prose column with the same typography as a doc page.
import * as React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import styles from './StandalonePage.module.css';

export default function StandalonePage({title, description, children}) {
  return (
    <Layout title={title} description={description}>
      <main className={styles.main}>
        <div className={clsx('markdown', styles.content)}>{children}</div>
      </main>
    </Layout>
  );
}
