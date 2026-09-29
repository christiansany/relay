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
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import styles from './Showcase.module.css';

// Logo grid of companies using Relay (data: customFields.users in
// docusaurus.config.js).
export default function Showcase({pinnedOnly = false}) {
  const {siteConfig} = useDocusaurusContext();
  const {withBaseUrl} = useBaseUrlUtils();
  const users = siteConfig.customFields.users.filter(u => !pinnedOnly || u.pinned);
  return (
    <div className={styles.grid}>
      {users.map(user => (
        <a key={user.caption} href={user.infoLink} className={styles.card} rel="noopener nofollow" target="_blank">
          <img src={withBaseUrl(user.image)} alt={user.caption} title={user.caption} loading="lazy" />
          <span className={styles.caption}>{user.caption}</span>
          {user.description ? <span className={styles.description}>{user.description}</span> : null}
        </a>
      ))}
    </div>
  );
}
