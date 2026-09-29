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
import StandalonePage from '../components/page/StandalonePage';

export default function Help() {
  return (
    <StandalonePage title="Help">
      <h1>Need help?</h1>
      <p>
        Relay is worked on full-time by Facebook's product infrastructure
        engineering teams. They're often around and available for questions.
      </p>
      <h2>Stack Overflow</h2>
      <p>
        Many members of the community use Stack Overflow to ask questions. Read
        through the{' '}
        <a href="https://stackoverflow.com/questions/tagged/relayjs?sort=active">
          existing questions
        </a>{' '}
        tagged with <b>#relayjs</b> or{' '}
        <a href="https://stackoverflow.com/questions/ask?tags=relayjs">
          ask your own
        </a>
        !
      </p>
      <h2>Discord</h2>
      <p>
        Many developers and users idle in the #relay channel of the{' '}
        <a href="https://discord.gg/Kb3SFkUeQt">GraphQL Discord server</a>.
      </p>
      <h2>Twitter</h2>
      <p>
        We are on Twitter as{' '}
        <a href="https://twitter.com/RelayFramework/">@RelayFramework</a>.
      </p>
    </StandalonePage>
  );
}
