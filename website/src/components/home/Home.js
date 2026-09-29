/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// react.dev-style homepage: hero, alternating feature sections with a code
// card + rendered result, showcase, and a community CTA.
import * as React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl, {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import CodeBlock from '@theme/CodeBlock';
import styles from './Home.module.css';

const FRAGMENT_CODE = `function Story({story}) {
  const data = useFragment(
    graphql\`
      fragment Story_story on Story {
        text
        author {
          name
        }
        ...LikeButton_story
      }
    \`,
    story,
  );
  return (
    <article>
      <h3>{data.author.name}</h3>
      <p>{data.text}</p>
      <LikeButton story={data} />
    </article>
  );
}`;

const QUERY_CODE = `query NewsfeedQuery {
  viewer {
    newsfeed(first: 10) {
      edges {
        node {
          id
          ...Story_story
        }
      }
    }
  }
}

# The compiler flattens every fragment
# into one optimized request:
#
# query NewsfeedQuery {
#   viewer {
#     newsfeed(first: 10) {
#       edges { node { id text
#         author { name }
#         likeCount viewerHasLiked } }
#     }
#   }
# }`;

const MUTATION_CODE = `function LikeButton({story}) {
  const data = useFragment(
    graphql\`
      fragment LikeButton_story on Story {
        id
        likeCount
        viewerHasLiked
      }
    \`,
    story,
  );
  const [commit] = useMutation(graphql\`
    mutation LikeButtonMutation($id: ID!) {
      likeStory(id: $id) {
        story { id likeCount viewerHasLiked }
      }
    }
  \`);
  return (
    <button onClick={() => commit({variables: {id: data.id}})}>
      {data.viewerHasLiked ? '♥' : '♡'} {data.likeCount}
    </button>
  );
}`;

const COMPILER_CODE = `$ relay-compiler --watch
[INFO] Compiling 1 project...
[INFO] Compiled Story_story.graphql.ts
[INFO] Compiled LikeButton_story.graphql.ts
[INFO] Compiled NewsfeedQuery.graphql.ts

// Generated types keep components honest:
import type {Story_story} from
  './__generated__/Story_story.graphql';

// Persisted queries ship an id, not text:
{"id": "8f2c…", "variables": {}}`;

function Section({wash, children, id}) {
  return (
    <section
      id={id}
      className={clsx(styles.section, wash === 'left' ? styles.washLeft : wash === 'right' ? styles.washRight : null)}>
      <div className={styles.sectionInner}>{children}</div>
    </section>
  );
}

function Header({title, children}) {
  return (
    <div className={styles.sectionHeader}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {React.Children.map(children, child =>
        typeof child === 'string' ? <p className={styles.sectionPara}>{child}</p> : child,
      )}
    </div>
  );
}

function Para({children}) {
  return <p className={styles.sectionPara}>{children}</p>;
}

const STORIES = [
  {id: '1', author: 'Ada Lovelace', text: 'Relay keeps every component in sync with the store, so this like count updates everywhere at once.', likes: 12},
  {id: '2', author: 'Grace Hopper', text: 'Fragments let components declare exactly the data they need.', likes: 7},
];

function LiveNewsfeed() {
  const [stories, setStories] = React.useState(STORIES.map(s => ({...s, liked: false})));
  const toggle = id =>
    setStories(list =>
      list.map(s => (s.id === id ? {...s, liked: !s.liked, likes: s.likes + (s.liked ? -1 : 1)} : s)),
    );
  return (
    <div className={styles.result}>
      <span className={styles.resultLabel}>Result</span>
      {stories.map(story => (
        <div key={story.id} className={styles.story}>
          <div className={styles.avatar}>{story.author[0]}</div>
          <div className={styles.storyBody}>
            <div className={styles.storyName}>{story.author}</div>
            <div className={styles.storyText}>{story.text}</div>
            <button type="button" className={styles.likeButton} onClick={() => toggle(story.id)}>
              {story.liked ? '♥' : '♡'} {story.likes}
            </button>
          </div>
        </div>
      ))}
      <span className={styles.storyMeta}>Click a heart: both the button and the count come from the same normalized record.</span>
    </div>
  );
}

function Example({code, language = 'jsx', title, children}) {
  return (
    <div className={styles.example}>
      <div className={styles.codeCard}>
        <CodeBlock language={language} title={title}>
          {code}
        </CodeBlock>
      </div>
      {children}
    </div>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  const {withBaseUrl} = useBaseUrlUtils();
  const logo = useBaseUrl('img/relay.svg');
  const showcase = siteConfig.customFields.users.filter(u => u.pinned);
  return (
    <div className={styles.home}>
      <div className={styles.hero}>
        <img className={styles.heroLogo} src={logo} alt="" />
        <h1 className={styles.heroTitle}>Relay</h1>
        <p className={styles.heroTagline}>{siteConfig.tagline}</p>
        <div className={styles.heroButtons}>
          <Link className={clsx('rd-button rd-button--primary', styles.button)} to="/docs/">
            Learn Relay
          </Link>
          <Link className={clsx('rd-button rd-button--outline', styles.button)} to="/docs/api-reference/relay-environment-provider/">
            API Reference
          </Link>
        </div>
      </div>

      <Section wash="left" id="fragments">
        <Header title="Declare data next to your components">
          <Para>
            Each component declares the data it needs with a GraphQL fragment. Relay reads exactly those fields from
            its store and re-renders the component only when they change. Components stay self-contained and can be
            moved anywhere in the tree.
          </Para>
        </Header>
        <Example code={FRAGMENT_CODE} title="Story.js">
          <LiveNewsfeed />
        </Example>
      </Section>

      <Section wash="right" id="queries">
        <Header title="Fetch everything in one round trip">
          <Para>
            The Relay compiler collects the fragments of an entire screen into a single optimized query ahead of time.
            No waterfalls, no over-fetching, and the request can start before your components even load.
          </Para>
        </Header>
        <Example code={QUERY_CODE} language="graphql" title="NewsfeedQuery.graphql">
          <div className={styles.result}>
            <span className={styles.resultLabel}>What the compiler does</span>
            <div className={styles.features}>
              <div className={styles.feature}>
                <h3 className={styles.featureTitle}>Validates</h3>
                <p className={styles.featureText}>Every document is checked against your schema at build time.</p>
              </div>
              <div className={styles.feature}>
                <h3 className={styles.featureTitle}>Optimizes</h3>
                <p className={styles.featureText}>Fragments are inlined and duplicate fields removed.</p>
              </div>
              <div className={styles.feature}>
                <h3 className={styles.featureTitle}>Types</h3>
                <p className={styles.featureText}>TypeScript or Flow types are generated for every fragment.</p>
              </div>
              <div className={styles.feature}>
                <h3 className={styles.featureTitle}>Persists</h3>
                <p className={styles.featureText}>Queries can be stored on the server and sent by id.</p>
              </div>
            </div>
          </div>
        </Example>
        <div className={styles.cta}>
          <Link className="rd-button rd-button--secondary" to="/docs/principles-and-architecture/thinking-in-relay/">
            Read Thinking in Relay
          </Link>
        </div>
      </Section>

      <Section wash="left" id="mutations">
        <Header title="Keep every component in sync">
          <Para>
            Relay stores data in a normalized cache keyed by id. When a mutation, subscription or refetch returns a
            record, every component showing it updates automatically, with optimistic updates and rollbacks built in.
          </Para>
        </Header>
        <Example code={MUTATION_CODE} title="LikeButton.js">
          <div className={styles.result}>
            <span className={styles.resultLabel}>Built-in UI patterns</span>
            <div className={styles.features} style={{gridTemplateColumns: '1fr'}}>
              {[
                ['Loading states', 'Suspense boundaries show fallbacks while data is in flight.'],
                ['Pagination', 'Connections and usePaginationFragment handle cursors for you.'],
                ['Optimistic updates', 'Show the result immediately; Relay rolls back on failure.'],
                ['Refetching', 'Refetch a fragment with new variables without touching the query.'],
              ].map(([t, d]) => (
                <div key={t} className={styles.feature}>
                  <h3 className={styles.featureTitle}>{t}</h3>
                  <p className={styles.featureText}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </Example>
      </Section>

      <Section wash="right" id="compiler">
        <Header title="Ship less, ship faster">
          <Para>
            Generated artifacts mean the runtime never parses GraphQL. Persisted queries keep bundles small and
            requests cacheable, and generated types catch mistakes before you run the app.
          </Para>
        </Header>
        <Example code={COMPILER_CODE} language="bash" title="Terminal">
          <div className={styles.result}>
            <span className={styles.resultLabel}>Built for scale</span>
            <Para>
              Relay powers facebook.com, Instagram and Meta's largest React and React Native apps, with tens of
              thousands of components and fragments. Its incremental compiler keeps iteration fast as your app grows.
            </Para>
            <div className={styles.logos}>
              {showcase.map(user => (
                <a key={user.caption} href={user.infoLink} rel="noopener nofollow" target="_blank">
                  <img src={withBaseUrl(user.image)} alt="" />
                  {user.caption}
                </a>
              ))}
            </div>
            <div className={styles.cta}>
              <Link className="rd-button rd-button--secondary rd-button--sm" to="/users">
                See who is using Relay
              </Link>
            </div>
          </div>
        </Example>
      </Section>

      <section className={styles.community}>
        <h2 className={styles.communityTitle}>Welcome to the Relay community</h2>
        <Para>Relay is built in the open by Meta and contributors around the world.</Para>
        <div className={styles.communityLinks}>
          <Link className="rd-button rd-button--primary" to="/docs/getting-started/quick-start/">
            Get Started
          </Link>
          <Link className="rd-button rd-button--secondary" to="/help">
            Join the community
          </Link>
          <Link className="rd-button rd-button--secondary" to="/blog">
            Read the blog
          </Link>
        </div>
      </section>
    </div>
  );
}
