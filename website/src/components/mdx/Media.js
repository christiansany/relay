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
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './Media.module.css';

// <Diagram name="store" alt="..." height={} width={}>caption</Diagram>
// Looks for /img/diagrams/<name>.svg (and <name>.dark.svg when present).
export function Diagram({name, src, alt, height, width, children}) {
  const lightSrc = useBaseUrl(src ?? `/img/diagrams/${name}.svg`);
  const darkSrc = useBaseUrl(src ? src.replace(/\.svg$/, '.dark.svg') : `/img/diagrams/${name}.dark.svg`);
  return (
    <figure className={clsx('rd-diagram', styles.diagram)}>
      <img src={lightSrc} alt={alt} height={height} width={width} className={styles.light} loading="lazy" />
      <img src={darkSrc} alt="" height={height} width={width} className={styles.dark} loading="lazy" onError={e => (e.currentTarget.style.display = 'none')} />
      {children ? <figcaption className={styles.caption}>{children}</figcaption> : null}
    </figure>
  );
}

export function DiagramGroup({children}) {
  return <div className={styles.diagramGroup}>{children}</div>;
}

// <Illustration src alt caption author authorLink />
export function Illustration({src, alt, caption, author, authorLink}) {
  const url = useBaseUrl(src);
  return (
    <figure className={styles.illustration}>
      <img src={url} alt={alt} loading="lazy" />
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
      {author ? (
        <span className={styles.credit}>
          Illustrated by {authorLink ? <a href={authorLink}>{author}</a> : author}
        </span>
      ) : null}
    </figure>
  );
}

export function IllustrationBlock({title, sequential = false, author, authorLink, children}) {
  const items = React.Children.toArray(children);
  const List = sequential ? 'ol' : 'div';
  return (
    <div className={styles.illustrationBlock}>
      {title ? <h3 className={styles.illustrationTitle}>{title}</h3> : null}
      <List className={clsx(styles.illustrationList, sequential && styles.sequential)}>
        {items.map((item, i) => (
          <li key={i} className={styles.illustrationItem}>
            {item}
          </li>
        ))}
      </List>
      {author ? (
        <span className={styles.credit}>
          Illustrated by {authorLink ? <a href={authorLink}>{author}</a> : author}
        </span>
      ) : null}
    </div>
  );
}

export function YouTubeIframe({src, title = 'YouTube video'}) {
  return (
    <div className={styles.video}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

export function Image({src, alt, ...rest}) {
  const url = useBaseUrl(src);
  return <img src={url} alt={alt} loading="lazy" className={styles.image} {...rest} />;
}
