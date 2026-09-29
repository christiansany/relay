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
import Showcase from '../components/community/Showcase';
import StandalonePage from '../components/page/StandalonePage';

export default function Users() {
  return (
    <StandalonePage title="Who's Using Relay?">
      <h1>Who's Using Relay?</h1>
      <p>Relay is used by many folks</p>
      <Showcase />
    </StandalonePage>
  );
}
