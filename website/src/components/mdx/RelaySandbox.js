/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// <RelaySandbox name="query-basic" />: a runnable Relay example.
//
// Files come from website/examples/<name> (packaged by plugins/relay-examples.js)
// or from code fences passed as children (```js src/App.js active```). The
// sandbox runs in Sandpack with a hidden in-browser GraphQL server, so
// queries, mutations, pagination and subscriptions really execute.
// Mirrors react.dev's Sandpack component (research/02 §4).
import * as React from 'react';
import clsx from 'clsx';
import BrowserOnly from '@docusaurus/BrowserOnly';
import CodeBlock from '@theme/CodeBlock';
import {useColorMode} from '@docusaurus/theme-common';
import styles from './RelaySandbox.module.css';

function parseChildrenFiles(children) {
  const kids = React.Children.toArray(children);
  const files = {};
  let first = null;
  kids.forEach(kid => {
    const code = kid?.props?.children;
    const props = code?.props ?? kid?.props ?? {};
    const meta = props.metastring ?? props.title ?? '';
    const lang = (props.className ?? '').replace('language-', '') || 'js';
    const parts = String(meta).trim().split(/\s+/).filter(Boolean);
    const flags = new Set(parts.filter(p => p === 'active' || p === 'hidden'));
    let name = parts.find(p => p !== 'active' && p !== 'hidden');
    if (!name) name = lang === 'css' ? 'styles.css' : `App.${lang}`;
    if (!name.startsWith('/')) name = '/' + name.replace(/^src\//, '');
    const source = typeof code?.props?.children === 'string' ? code.props.children : typeof code === 'string' ? code : '';
    files[name] = {code: source.replace(/\n$/, ''), hidden: flags.has('hidden'), active: flags.has('active')};
    if (!first) first = name;
  });
  if (first && !Object.values(files).some(f => f.active)) files[first].active = true;
  return files;
}

function useExample(name) {
  const [state, setState] = React.useState({status: name ? 'loading' : 'idle', example: null});
  React.useEffect(() => {
    if (!name) return undefined;
    let cancelled = false;
    setState({status: 'loading', example: null});
    import('@generated/relay-examples/default/index.js')
      .then(mod => {
        const loader = mod.default[name];
        if (!loader) throw new Error(`Unknown example "${name}"`);
        return loader();
      })
      .then(mod => {
        if (!cancelled) setState({status: 'ready', example: mod.default ?? mod});
      })
      .catch(error => {
        if (!cancelled) setState({status: 'error', example: null, error});
      });
    return () => {
      cancelled = true;
    };
  }, [name]);
  return state;
}

// Static fallback: file tabs with highlighted code (no execution).
function StaticFiles({files, title}) {
  const visible = Object.entries(files).filter(([, f]) => !f.hidden);
  const initial = Math.max(0, visible.findIndex(([, f]) => f.active));
  const [active, setActive] = React.useState(initial);
  if (visible.length === 0) return null;
  const [name, file] = visible[active] ?? visible[0];
  const lang = name.split('.').pop();
  return (
    <div className={styles.staticBox}>
      <div className={styles.header}>
        <div className={styles.tabs} role="tablist">
          {visible.map(([file, f], i) => (
            <button key={file} role="tab" type="button" aria-selected={i === active} className={clsx(styles.tab, i === active && styles.tabActive)} onClick={() => setActive(i)}>
              {file.replace(/^\//, '')}
            </button>
          ))}
        </div>
        {title ? <span className={styles.title}>{title}</span> : null}
      </div>
      <div className={styles.staticBody}>
        <CodeBlock language={lang === 'tsx' || lang === 'ts' ? lang : lang === 'css' ? 'css' : 'jsx'}>{file.code}</CodeBlock>
      </div>
    </div>
  );
}

function LiveSandbox({files, dependencies, title, description, height}) {
  const {colorMode} = useColorMode();
  const Sandpack = require('./RelaySandboxLive').default;
  return <Sandpack files={files} dependencies={dependencies} title={title} description={description} dark={colorMode === 'dark'} height={height} />;
}

export default function RelaySandbox({name, children, static: isStatic = false, title, description, height}) {
  const inline = React.useMemo(() => (children ? parseChildrenFiles(children) : null), [children]);
  const {status, example, error} = useExample(inline ? null : name);
  const files = inline ?? example?.files ?? null;
  const resolvedTitle = title ?? example?.title ?? name;
  const resolvedDescription = description ?? example?.description;

  if (!inline && status === 'loading') {
    return (
      <div className={clsx('rd-sandbox', styles.sandbox)}>
        <div className={styles.header}>
          <span className={styles.title}>{resolvedTitle}</span>
        </div>
        <div className={styles.placeholder}>Loading example…</div>
      </div>
    );
  }
  if (!inline && status === 'error') {
    return (
      <div className={clsx('rd-sandbox', styles.sandbox)}>
        <div className={styles.placeholder}>
          Example <code>{name}</code> is not available ({String(error?.message ?? error)}).
        </div>
      </div>
    );
  }
  if (!files) return null;

  return (
    <div className={clsx('rd-sandbox', styles.sandbox)} data-example={name}>
      {isStatic || inline ? (
        <StaticFiles files={files} title={resolvedTitle} />
      ) : (
        <BrowserOnly fallback={<StaticFiles files={files} title={resolvedTitle} />}>
          {() => <LiveSandbox files={files} dependencies={example?.dependencies} title={resolvedTitle} description={resolvedDescription} height={height} />}
        </BrowserOnly>
      )}
    </div>
  );
}
