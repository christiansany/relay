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
import useBaseUrl from '@docusaurus/useBaseUrl';
import {IconGitHub, IconLink} from '../icons';
import styles from './Community.module.css';

// <TeamMember name permalink photo github twitter bsky personal title group>bio</TeamMember>
export function TeamMember({name, permalink, photo, github, twitter, bsky, personal, title, group, children}) {
  const photoUrl = useBaseUrl(photo);
  return (
    <div className={styles.member} id={permalink}>
      {photo ? <img className={styles.photo} src={photoUrl} alt={name} loading="lazy" /> : null}
      <div className={styles.info}>
        <h3 className={styles.name}>
          <a href={`#${permalink}`}>{name}</a>
        </h3>
        {title ? <div className={styles.title}>{title}</div> : null}
        {group ? <div className={styles.group}>{group}</div> : null}
        {children ? <div className={styles.bio}>{children}</div> : null}
        <div className={styles.links}>
          {github ? (
            <a href={`https://github.com/${github}`} rel="noopener">
              <IconGitHub /> {github}
            </a>
          ) : null}
          {twitter ? (
            <a href={`https://twitter.com/${twitter}`} rel="noopener">
              @{twitter}
            </a>
          ) : null}
          {bsky ? (
            <a href={`https://bsky.app/profile/${bsky}`} rel="noopener">
              {bsky}
            </a>
          ) : null}
          {personal ? (
            <a href={`https://${personal}`} rel="noopener">
              <IconLink /> {personal}
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
