/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Sidebar categories with react.dev's behavior (SidebarRouteTree.tsx):
//
// - A top-level category without a page of its own is a section heading:
//   always open, not clickable, separated from the previous section by a rule.
// - Any other category is an expandable item. Whether it is expanded depends
//   only on the current URL: it is open while you are on its page or on a page
//   inside it, and closed otherwise. There is no separate toggle; clicking it
//   navigates to its page (or, if it has none, to its first page), which opens
//   it and closes the one you came from.
import * as React from 'react';
import clsx from 'clsx';
import {ThemeClassNames, Collapsible} from '@docusaurus/theme-common';
import {isSamePath} from '@docusaurus/theme-common/internal';
import {
  isActiveSidebarItem,
  findFirstSidebarItemLink,
  useVisibleSidebarItems,
} from '@docusaurus/plugin-content-docs/client';
import Link from '@docusaurus/Link';
import DocSidebarItems from '@theme/DocSidebarItems';
import DocSidebarItemLink, {SidebarBadge} from '@theme/DocSidebarItem/Link';
import {IconChevron} from '@site/src/components/icons';
import {
  SidebarDepthProvider,
  useSidebarDepth,
  useScrollIntoViewIfSelected,
} from '../depth';
import styles from './styles.module.css';

const COLLAPSE_DURATION_MS = 250;

export default function DocSidebarItemCategory(props) {
  const {item, activePath, level} = props;
  const visibleChildren = useVisibleSidebarItems(item.items, activePath);
  if (visibleChildren.length === 0) {
    return <DocSidebarItemCategoryEmpty {...props} />;
  }
  if (level === 1 && item.href == null) {
    return <DocSidebarItemSection {...props} />;
  }
  return <DocSidebarItemExpandable {...props} />;
}

// If a category doesn't have any visible children, we render it as a link
function DocSidebarItemCategoryEmpty({item, ...props}) {
  if (typeof item.href !== 'string') {
    return null;
  }
  const {type, collapsed, collapsible, items, linkUnlisted, ...forwardableProps} = item;
  return <DocSidebarItemLink item={{type: 'link', ...forwardableProps}} {...props} />;
}

function DocSidebarItemSection({item, onItemClick, activePath, level}) {
  return (
    <li
      className={clsx(
        ThemeClassNames.docs.docSidebarItemCategory,
        ThemeClassNames.docs.docSidebarItemCategoryLevel(level),
        'menu__list-item',
        'rd-sidebar-section-group',
        item.className,
      )}>
      <h3 className="rd-sidebar-section">{item.label}</h3>
      <ul className="menu__list">
        <SidebarDepthProvider value={0}>
          <DocSidebarItems items={item.items} onItemClick={onItemClick} activePath={activePath} level={level + 1} />
        </SidebarDepthProvider>
      </ul>
    </li>
  );
}

function DocSidebarItemExpandable({item, onItemClick, activePath, level, index, ...props}) {
  const {items, label, className, href, customProps} = item;
  const depth = useSidebarDepth();
  const isCurrentPage = href != null && isSamePath(href, activePath);
  const isExpanded = isActiveSidebarItem(item, activePath);
  const to = React.useMemo(() => href ?? findFirstSidebarItemLink(item), [href, item]);
  const ref = React.useRef(null);
  useScrollIntoViewIfSelected(ref, isCurrentPage);

  return (
    <li
      className={clsx(
        ThemeClassNames.docs.docSidebarItemCategory,
        ThemeClassNames.docs.docSidebarItemCategoryLevel(level),
        'menu__list-item',
        {'menu__list-item--collapsed': !isExpanded},
        className,
      )}>
      <Link
        ref={ref}
        className={clsx('menu__link', 'rd-sidebar-link', `rd-sidebar-link--depth-${Math.min(depth, 2)}`, styles.link, {
          'menu__link--active': isCurrentPage,
        })}
        to={to}
        onClick={() => onItemClick?.(item)}
        aria-current={isCurrentPage ? 'page' : undefined}
        aria-expanded={isExpanded}
        {...props}>
        <span title={label} className={styles.label}>
          {label}
          <SidebarBadge customProps={customProps} />
        </span>
        <span className={clsx(styles.arrow, isExpanded && styles.arrowExpanded)}>
          <IconChevron width={20} height={20} />
        </span>
      </Link>
      <CollapseWrapper isExpanded={isExpanded}>
        <Collapsible lazy as="ul" className="menu__list" collapsed={!isExpanded} animation={{duration: COLLAPSE_DURATION_MS}}>
          <SidebarDepthProvider value={depth + 1}>
            <DocSidebarItems
              items={items}
              tabIndex={isExpanded ? 0 : -1}
              onItemClick={onItemClick}
              activePath={activePath}
              level={level + 1}
            />
          </SidebarDepthProvider>
        </Collapsible>
      </CollapseWrapper>
    </li>
  );
}

// Fades the list while it expands or collapses, and ignores clicks until the
// animation is done (like react.dev's CollapseWrapper).
function CollapseWrapper({isExpanded, children}) {
  const ref = React.useRef(null);
  const wasExpanded = React.useRef(isExpanded);
  React.useEffect(() => {
    if (wasExpanded.current === isExpanded || ref.current == null) {
      return undefined;
    }
    wasExpanded.current = isExpanded;
    const node = ref.current;
    node.style.pointerEvents = 'none';
    const timeout = window.setTimeout(() => {
      node.style.pointerEvents = '';
    }, COLLAPSE_DURATION_MS + 100);
    return () => window.clearTimeout(timeout);
  }, [isExpanded]);
  return (
    <div ref={ref} className={clsx(styles.collapse, isExpanded && styles.collapseExpanded)}>
      {children}
    </div>
  );
}
