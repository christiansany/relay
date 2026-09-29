/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Client-only Sandpack wrapper for <RelaySandbox>. Loaded lazily in the
// browser; never imported during SSR.
import * as React from 'react';
import clsx from 'clsx';
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
  SandpackFileExplorer,
  useSandpack,
  useSandpackConsole,
} from '@codesandbox/sandpack-react';
import {IconChevron} from '../icons';
import {sandpackThemeLight, sandpackThemeDark} from './sandpackTheme';
import styles from './RelaySandbox.module.css';

function Toolbar({title, expanded, onToggleExpand}) {
  const {sandpack} = useSandpack();
  const {files, activeFile, setActiveFile, visibleFiles, resetAllFiles} = sandpack;
  return (
    <div className={styles.header}>
      <div className={styles.tabs} role="tablist">
        {visibleFiles.map(file => (
          <button key={file} type="button" role="tab" aria-selected={file === activeFile} className={clsx(styles.tab, file === activeFile && styles.tabActive)} onClick={() => setActiveFile(file)}>
            {file.replace(/^\//, '')}
          </button>
        ))}
      </div>
      <div className={styles.actions}>
        {title ? <span className={styles.title}>{title}</span> : null}
        <button type="button" className={styles.action} onClick={() => resetAllFiles()} title="Reset all files">
          Reset
        </button>
        <button type="button" className={styles.action} onClick={onToggleExpand} title={expanded ? 'Collapse' : 'Expand'}>
          <IconChevron direction={expanded ? 'up' : 'down'} width={16} height={16} /> {expanded ? 'Show less' : 'Show more'}
        </button>
      </div>
    </div>
  );
}

function formatLogValue(value) {
  if (typeof value === 'string') return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

// Like react.dev's sandbox console: strings print as-is. SandpackConsole
// would wrap every string in quotes.
function Console() {
  const {logs} = useSandpackConsole({resetOnPreviewRestart: true, maxMessageCount: 50});
  if (logs.length === 0) return null;
  return (
    <div className={styles.console}>
      {logs.map(({id, method, data}) => (
        <div key={id} className={clsx(styles.consoleLine, (method === 'error' || method === 'warn') && styles[method])}>
          {(data ?? []).map(formatLogValue).join(' ')}
        </div>
      ))}
    </div>
  );
}

export default function RelaySandboxLive({files, dependencies, title, description, dark, height}) {
  const [expanded, setExpanded] = React.useState(false);
  const sandpackFiles = React.useMemo(() => {
    const out = {};
    // Example images are served from this site's static/img/examples; point
    // them at the current origin so previews and local builds show them too.
    const origin = typeof window === 'undefined' ? 'https://relay.dev' : window.location.origin;
    Object.entries(files).forEach(([name, f]) => {
      const code = f.code.replaceAll('https://relay.dev/img/examples/', `${origin}/img/examples/`);
      out[name] = {code, hidden: !!f.hidden, active: !!f.active};
    });
    // Sandpack's react-ts template ships its own /index.tsx; ours replaces it.
    return out;
  }, [files]);
  const activeFile = Object.entries(files).find(([, f]) => f.active)?.[0];
  return (
    <SandpackProvider
      template="react-ts"
      theme={dark ? sandpackThemeDark : sandpackThemeLight}
      files={sandpackFiles}
      customSetup={{
        dependencies: dependencies ?? {},
      }}
      options={{
        activeFile,
        visibleFiles: Object.entries(files)
          .filter(([, f]) => !f.hidden)
          .map(([name]) => name),
        recompileMode: 'delayed',
        recompileDelay: 500,
        autorun: true,
        autoReload: true,
      }}>
      <Toolbar title={title} expanded={expanded} onToggleExpand={() => setExpanded(e => !e)} />
      <SandpackLayout className={clsx(styles.layout, expanded && styles.layoutExpanded)} style={height ? {'--rd-sandbox-height': `${height}px`} : undefined}>
        <SandpackCodeEditor showTabs={false} showLineNumbers={false} showInlineErrors wrapContent={false} closableTabs={false} className={styles.editor} />
        <SandpackPreview showOpenInCodeSandbox={false} showRefreshButton className={styles.preview} />
      </SandpackLayout>
      <Console />
      {description ? <div className={styles.description}>{description}</div> : null}
    </SandpackProvider>
  );
}
