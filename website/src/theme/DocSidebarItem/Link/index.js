/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Sidebar link with optional tag badge (customProps.tag) and version icon.
import * as React from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {isActiveSidebarItem} from '@docusaurus/plugin-content-docs/client';
import Link from '@docusaurus/Link';
import isInternalUrl from '@docusaurus/isInternalUrl';
import IconExternalLink from '@theme/Icon/ExternalLink';
import {IconCanary, IconExperimental} from '@site/src/components/icons';
import {useSidebarDepth, useScrollIntoViewIfSelected} from '../depth';
import styles from './styles.module.css';

export function SidebarBadge({customProps}) {
  if (!customProps) {
    return null;
  }
  const {tag, version} = customProps;
  return (
    <>
      {tag ? <span className={clsx('rd-tag', `rd-tag--${tag}`)}>{tag}</span> : null}
      {version === 'experimental' ? <IconExperimental className={styles.versionIcon} width={14} height={14} /> : null}
      {version === 'canary' ? <IconCanary className={styles.versionIcon} width={14} height={14} /> : null}
    </>
  );
}

export default function DocSidebarItemLink({item, onItemClick, activePath, level, index, ...props}) {
  const {href, label, className, autoAddBaseUrl, customProps} = item;
  const isActive = isActiveSidebarItem(item, activePath);
  const isInternalLink = isInternalUrl(href);
  const depth = useSidebarDepth();
  const ref = React.useRef(null);
  useScrollIntoViewIfSelected(ref, isActive);
  return (
    <li
      className={clsx(
        ThemeClassNames.docs.docSidebarItemLink,
        ThemeClassNames.docs.docSidebarItemLinkLevel(level),
        'menu__list-item',
        className,
      )}
      key={label}>
      <Link
        ref={ref}
        className={clsx('menu__link', 'rd-sidebar-link', `rd-sidebar-link--depth-${Math.min(depth, 2)}`, !isInternalLink && styles.menuExternalLink, {
          'menu__link--active': isActive,
        })}
        autoAddBaseUrl={autoAddBaseUrl}
        aria-current={isActive ? 'page' : undefined}
        to={href}
        {...(isInternalLink && {
          onClick: onItemClick ? () => onItemClick(item) : undefined,
        })}
        {...props}>
        <span title={label} className={styles.linkLabel}>
          {label}
        </span>
        <SidebarBadge customProps={customProps} />
        {!isInternalLink && <IconExternalLink />}
      </Link>
    </li>
  );
}
