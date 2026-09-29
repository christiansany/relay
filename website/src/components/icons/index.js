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

// Inline SVG icons mirroring react.dev's src/components/Icon/*.
const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true,
  focusable: false,
};

export function IconNote(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1 5a1 1 0 1 1 2 0v6a1 1 0 1 1-2 0V7Zm1 11.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"
      />
    </svg>
  );
}

export function IconPitfall(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M12 2 1.5 20h21L12 2Zm-1 7a1 1 0 1 1 2 0v4a1 1 0 1 1-2 0V9Zm1 8.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"
      />
    </svg>
  );
}

export function IconWarning(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm3.54 12.12a1 1 0 0 1-1.42 1.42L12 13.4l-2.12 2.13a1 1 0 0 1-1.42-1.42L10.6 12 8.46 9.88a1 1 0 1 1 1.42-1.42L12 10.6l2.12-2.13a1 1 0 1 1 1.42 1.42L13.4 12l2.13 2.12Z"
      />
    </svg>
  );
}

export function IconDeepDive(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm3 9.5h-6v-1.25c0-.45.3-.85.73-.97A8.6 8.6 0 0 1 12 14c.78 0 1.55.1 2.27.28.43.12.73.52.73.97v1.25Z"
      />
    </svg>
  );
}

export function IconCanary(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M12 2c1.1 0 2 .9 2 2v2.1A6 6 0 0 1 18 12v5l2 2v1H4v-1l2-2v-5a6 6 0 0 1 4-5.9V4c0-1.1.9-2 2-2Zm-2 20h4a2 2 0 0 1-4 0Z"
      />
    </svg>
  );
}

export function IconExperimental(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M9 2h6v2h-1v5.6l5.6 9.4A2 2 0 0 1 17.9 22H6.1a2 2 0 0 1-1.7-3L10 9.6V4H9V2Zm3 7.9V4h0Zm-1.2 1.3L7.5 17h9l-3.3-5.8V4h-2v7.2Z"
      />
    </svg>
  );
}

export function IconHint(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M12 2a7 7 0 0 0-4 12.75V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.25A7 7 0 0 0 12 2Zm-2 18h4a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1Z"
      />
    </svg>
  );
}

export function IconSolution(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.6 14.2-3.6-3.6 1.4-1.4 2.2 2.2 5.4-5.4 1.4 1.4-6.8 6.8Z"
      />
    </svg>
  );
}

export function IconChevron({direction = 'down', ...props}) {
  const rotate = {down: 0, up: 180, left: 90, right: -90}[direction] ?? 0;
  return (
    <svg
      {...base}
      {...props}
      style={{transform: `rotate(${rotate}deg)`, ...props.style}}>
      <path
        fill="currentColor"
        d="M5.6 8.6a1 1 0 0 1 1.4 0l5 5 5-5a1 1 0 1 1 1.4 1.4l-5.7 5.7a1 1 0 0 1-1.4 0L5.6 10a1 1 0 0 1 0-1.4Z"
      />
    </svg>
  );
}

export function IconNavArrow({displayDirection = 'right', ...props}) {
  return <IconChevron direction={displayDirection} {...props} />;
}

export function IconCopy(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M16 1H4a2 2 0 0 0-2 2v12h2V3h12V1Zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 16H8V7h11v14Z"
      />
    </svg>
  );
}

export function IconTerminal(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M3 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H3Zm3.3 4.3 3.7 3.7-3.7 3.7-1.4-1.4 2.3-2.3-2.3-2.3 1.4-1.4ZM11 15h6v2h-6v-2Z"
      />
    </svg>
  );
}

export function IconSearch(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M10 2a8 8 0 1 0 4.9 14.3l5.4 5.4 1.4-1.4-5.4-5.4A8 8 0 0 0 10 2Zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"
      />
    </svg>
  );
}

export function IconGitHub(props) {
  return (
    <svg {...base} viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"
      />
    </svg>
  );
}

export function IconLink(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M10.6 13.4a1 1 0 0 1 0 1.4l-.7.7a4 4 0 0 1-5.7-5.7l2.8-2.8a4 4 0 0 1 5.7 0 1 1 0 1 1-1.4 1.4 2 2 0 0 0-2.9 0L5.6 11.2a2 2 0 1 0 2.9 2.9l.7-.7a1 1 0 0 1 1.4 0Zm2.8-2.8a1 1 0 0 1 0-1.4l.7-.7a4 4 0 1 1 5.7 5.7l-2.8 2.8a4 4 0 0 1-5.7 0 1 1 0 1 1 1.4-1.4 2 2 0 0 0 2.9 0l2.8-2.8a2 2 0 1 0-2.9-2.9l-.7.7a1 1 0 0 1-1.4 0Z"
      />
    </svg>
  );
}

export function IconNewPage(props) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14V3ZM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
      />
    </svg>
  );
}
