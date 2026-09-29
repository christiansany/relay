/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Adds a shadow to the sticky navbar once the page is scrolled (react.dev
// TopNav behavior).
if (typeof window !== 'undefined') {
  const update = () => {
    const nav = document.querySelector('.navbar');
    if (!nav) {
      return;
    }
    nav.classList.toggle('rd-navbar--scrolled', window.scrollY > 4);
  };
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('load', update);
  document.addEventListener('DOMContentLoaded', update);
}
