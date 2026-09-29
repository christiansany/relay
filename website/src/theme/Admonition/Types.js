/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Maps Docusaurus admonition syntax (:::note etc.) onto the react.dev callouts
// so authors can use either `:::pitfall` or <Pitfall>.
import * as React from 'react';
import Callout, {Wip} from '@site/src/components/mdx/Callout';
import {DeepDive} from '@site/src/components/mdx/DeepDive';
import {Recap} from '@site/src/components/mdx/Structure';

function make(type) {
  return function AdmonitionType({title, children}) {
    // Docusaurus passes the default (translated) label as `title`; we only
    // keep custom titles (":::note[Custom title]").
    const custom = typeof title === 'string' ? title : undefined;
    return (
      <Callout type={type} title={custom}>
        {children}
      </Callout>
    );
  };
}

const Note = make('note');
const Pitfall = make('pitfall');
const DeprecatedType = make('deprecated');
const Experimental = make('experimental');
const Canary = make('canary');

export default {
  note: Note,
  tip: Note,
  info: Note,
  secondary: Note,
  important: Note,
  success: Note,
  caution: Pitfall,
  warning: Pitfall,
  pitfall: Pitfall,
  danger: DeprecatedType,
  deprecated: DeprecatedType,
  experimental: Experimental,
  canary: Canary,
  wip: ({title, children}) => <Wip title={typeof title === 'string' ? title : undefined}>{children}</Wip>,
  deepdive: ({title, children}) => <DeepDive title={typeof title === 'string' ? title : undefined}>{children}</DeepDive>,
  recap: ({children}) => <Recap>{children}</Recap>,
};
