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
import clsx from 'clsx';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import {IconTerminal, IconCopy} from '../icons';
import styles from './CodeBlocks.module.css';

// <CodeStep step={1}>text</CodeStep>: inline colored highlight referencing the
// [[step, line, "substring"]] annotations of a preceding code block.
export function CodeStep({step = 1, children}) {
  return (
    <span className={clsx('rd-code-step', `rd-code-step--${((step - 1) % 4) + 1}`)} data-step={step}>
      {children}
    </span>
  );
}

// <ConsoleBlock level="error|warning|info">message</ConsoleBlock>
export function ConsoleBlock({level = 'error', children}) {
  return (
    <div className={clsx('rd-console-block', styles.console, styles[level])} role="note">
      <div className={styles.consoleHeader}>
        <span className={styles.consoleDot} />
        <span className={styles.consoleDot} />
        <span className={styles.consoleDot} />
        <span className={styles.consoleLabel}>Console</span>
      </div>
      <div className={styles.consoleBody}>
        <ConsoleLogLine level={level}>{children}</ConsoleLogLine>
      </div>
    </div>
  );
}

export function ConsoleBlockMulti({children}) {
  return (
    <div className={clsx('rd-console-block', styles.console)} role="note">
      <div className={styles.consoleHeader}>
        <span className={styles.consoleDot} />
        <span className={styles.consoleDot} />
        <span className={styles.consoleDot} />
        <span className={styles.consoleLabel}>Console</span>
      </div>
      <div className={styles.consoleBody}>{children}</div>
    </div>
  );
}

const LEVEL_ICON = {error: '⨂', warning: '⚠', info: 'ⓘ', log: ''};
export function ConsoleLogLine({level = 'log', children}) {
  return (
    <div className={clsx(styles.consoleLine, styles[level])}>
      <span className={styles.consoleIcon}>{LEVEL_ICON[level] ?? ''}</span>
      <code className={styles.consoleText}>{children}</code>
    </div>
  );
}

// <TerminalBlock>npm install react-relay</TerminalBlock>
export function TerminalBlock({children, level = 'info'}) {
  const [copied, setCopied] = React.useState(false);
  const text = React.useMemo(() => flatten(children).trim(), [children]);
  const onCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };
  return (
    <div className={clsx('rd-terminal-block', styles.terminal)}>
      <div className={styles.terminalHeader}>
        <span className={styles.terminalTitle}>
          <IconTerminal /> Terminal
        </span>
        <button type="button" className={styles.copy} onClick={onCopy} aria-label="Copy command">
          <IconCopy /> {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className={styles.terminalBody}>
        <code>{text}</code>
      </pre>
    </div>
  );
}

function flatten(node) {
  if (node == null || typeof node === 'boolean') {
    return '';
  }
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(flatten).join('');
  }
  if (node.props && node.props.children) {
    return flatten(node.props.children);
  }
  return '';
}

// <PackageImport>: side-by-side npm install + import snippet.
export function PackageImport({children}) {
  const kids = React.Children.toArray(children);
  return (
    <div className={clsx('rd-package-import', styles.packageImport)}>
      {kids.map((child, i) => (
        <div key={i} className={styles.packageImportCol}>
          {child}
        </div>
      ))}
    </div>
  );
}

// <GraphQLBlock title="schema.graphql">...</GraphQLBlock>
export function GraphQLBlock({children, title}) {
  return (
    <CodeBlock language="graphql" title={title}>
      {typeof children === 'string' ? children.replace(/^\n/, '') : flatten(children)}
    </CodeBlock>
  );
}

// <GeneratedFileNote />: explains __generated__ artifacts.
export function GeneratedFileNote({name}) {
  return (
    <p className={styles.generatedNote}>
      <strong>Generated file.</strong> {name ? <code>{name}</code> : 'Files under'}{' '}
      {name ? 'is' : <code>__generated__/</code>} produced by the Relay compiler from your{' '}
      <code>graphql</code> tagged templates. You never edit them by hand; run{' '}
      <code>relay-compiler</code> (or <code>--watch</code>) after changing a query or fragment.
    </p>
  );
}

// <CodeTabs> — simple alias for Docusaurus Tabs with code-oriented styling.
export function CodeTabs({children, ...props}) {
  return (
    <Tabs {...props} className={clsx('rd-code-tabs', props.className)}>
      {children}
    </Tabs>
  );
}
export {TabItem as CodeTab};
