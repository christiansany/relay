/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Visual nesting depth in the sidebar, as react.dev counts it: items directly
// under a section heading are depth 0 (bold), the children of an expandable
// item are depth 1, and so on. Docusaurus' own `level` also counts section
// headings, so it can't be used for this.
import * as React from 'react';

const SidebarDepthContext = React.createContext(0);

export const SidebarDepthProvider = SidebarDepthContext.Provider;

export function useSidebarDepth() {
  return React.useContext(SidebarDepthContext);
}

// react.dev scrolls the selected sidebar entry into view on navigation.
export function useScrollIntoViewIfSelected(ref, selected) {
  React.useEffect(() => {
    const node = ref.current;
    if (!selected || node == null) {
      return;
    }
    if (typeof node.scrollIntoViewIfNeeded === 'function') {
      node.scrollIntoViewIfNeeded();
    } else {
      node.scrollIntoView({block: 'nearest'});
    }
  }, [ref, selected]);
}
