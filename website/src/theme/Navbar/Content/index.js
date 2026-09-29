/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Mirrors react.dev's TopNav: logo + version pill on the left, centered
// search, section pills + theme toggle + GitHub on the right.
import * as React from 'react';
import clsx from 'clsx';
import {useThemeConfig, ErrorCauseBoundary, ThemeClassNames} from '@docusaurus/theme-common';
import {splitNavbarItems, useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import {useActiveDocContext, useDocsVersionCandidates} from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import NavbarItem from '@theme/NavbarItem';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import SearchBar from '@theme/SearchBar';
import NavbarMobileSidebarToggle from '@theme/Navbar/MobileSidebar/Toggle';
import NavbarLogo from '@theme/Navbar/Logo';
import NavbarSearch from '@theme/Navbar/Search';
import Link from '@docusaurus/Link';
import {IconGitHub} from '@site/src/components/icons';
import styles from './styles.module.css';

function useNavbarItems() {
  return useThemeConfig().navbar.items;
}

function NavbarItems({items}) {
  return (
    <>
      {items.map((item, i) => (
        <ErrorCauseBoundary
          key={i}
          onError={error =>
            new Error(
              `A theme navbar item failed to render.
Please double-check the following navbar item (themeConfig.navbar.items) of your Docusaurus config:
${JSON.stringify(item, null, 2)}`,
              {cause: error},
            )
          }>
          <NavbarItem {...item} />
        </ErrorCauseBoundary>
      ))}
    </>
  );
}

function VersionPill() {
  const {siteConfig} = useDocusaurusContext();
  const versionsPath = siteConfig.customFields?.versionsPath ?? '/versions';
  let label = null;
  try {
    const candidates = useDocsVersionCandidates(undefined);
    const {activeVersion} = useActiveDocContext(undefined);
    const version = activeVersion ?? candidates[0];
    label = version?.label ?? null;
  } catch (e) {
    label = null;
  }
  if (!label) {
    return null;
  }
  return (
    <Link className="rd-version-pill" to={versionsPath} title="Documentation versions">
      {label}
    </Link>
  );
}

export default function NavbarContent() {
  const mobileSidebar = useNavbarMobileSidebar();
  const items = useNavbarItems();
  const [leftItems, rightItems] = splitNavbarItems(items);
  const searchBarItem = items.find(item => item.type === 'search');
  const {siteConfig} = useDocusaurusContext();
  const repoUrl = `https://github.com/${siteConfig.organizationName}/${siteConfig.projectName}`;

  return (
    <div className={clsx('navbar__inner', styles.inner)}>
      <div className={clsx(ThemeClassNames.layout.navbar.containerLeft, 'navbar__items', styles.left)}>
        {!mobileSidebar.disabled && <NavbarMobileSidebarToggle />}
        <NavbarLogo />
        <VersionPill />
        <NavbarItems items={leftItems.filter(item => item.type !== 'search')} />
      </div>
      {!searchBarItem && (
        <div className={clsx('rd-navbar-search', styles.search)}>
          <NavbarSearch>
            <SearchBar />
          </NavbarSearch>
        </div>
      )}
      <div className={clsx(ThemeClassNames.layout.navbar.containerRight, 'navbar__items navbar__items--right', styles.right)}>
        <div className={styles.sections}>
          <NavbarItems items={rightItems} />
        </div>
        <NavbarColorModeToggle className={styles.colorModeToggle} />
        <Link
          className={clsx('rd-icon-button', styles.github)}
          href={repoUrl}
          aria-label="Relay on GitHub"
          title="Relay on GitHub">
          <IconGitHub width={22} height={22} />
        </Link>
      </div>
    </div>
  );
}
