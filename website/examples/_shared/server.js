// In-browser GraphQL "server" used by the runnable examples.
// Runs graphql-js `execute` / `subscribe` against the shared schema with an
// in-memory dataset, simulated latency and a tiny PubSub for subscriptions.
// It is bundled into every sandbox as a hidden file and also executed by
// scripts/examples-verify.mjs in Node.

import {buildSchema, execute, parse, subscribe, validate} from 'graphql';
import schemaSDL from './schema.js';

export const LATENCY_MS = 600;

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const AVATARS = {
  ada: 'https://relay.dev/img/examples/ada.svg',
  grace: 'https://relay.dev/img/examples/grace.svg',
  linus: 'https://relay.dev/img/examples/linus.svg',
  margaret: 'https://relay.dev/img/examples/margaret.svg',
  katherine: 'https://relay.dev/img/examples/katherine.svg',
  alan: 'https://relay.dev/img/examples/alan.svg',
};

function makeImage(uri, altText) {
  return {uri, width: 96, height: 96, altText};
}

export function createDatabase() {
  const users = new Map();
  const stories = new Map();
  const comments = new Map();
  const follows = new Set();
  const likes = new Set();

  const addUser = (id, name, username, bio, location, joined, avatar) => {
    users.set(id, {
      __typename: 'User',
      id,
      name,
      username,
      bio,
      location: location ? {name: location} : null,
      joined,
      profilePicture: makeImage(avatar, `${name}'s profile picture`),
      friendIds: [],
      storyIds: [],
      followerCount: 0,
    });
    return users.get(id);
  };
  const viewer = addUser('user:1', 'Ada Lovelace', 'ada', 'Writes programs for machines that do not exist yet.', 'London', '1843-01-01', AVATARS.ada);
  addUser('user:2', 'Grace Hopper', 'grace', 'Compilers, COBOL and nanoseconds.', 'Arlington, VA', '1952-06-01', AVATARS.grace);
  addUser('user:3', 'Linus Torvalds', 'linus', 'Just for fun.', 'Portland, OR', '1991-08-25', AVATARS.linus);
  addUser('user:4', 'Margaret Hamilton', 'margaret', 'Software engineering, before it had a name.', 'Boston, MA', '1969-07-20', AVATARS.margaret);
  addUser('user:5', 'Katherine Johnson', 'katherine', 'Trajectories, by hand.', 'Hampton, VA', '1953-01-01', AVATARS.katherine);
  addUser('user:6', 'Alan Turing', 'alan', 'Can machines think?', 'Manchester', '1936-01-01', AVATARS.alan);
  users.get('user:1').friendIds = ['user:2', 'user:3', 'user:4', 'user:5', 'user:6'];
  users.get('user:2').friendIds = ['user:1', 'user:4', 'user:5'];
  users.get('user:3').friendIds = ['user:1'];
  users.get('user:4').friendIds = ['user:1', 'user:2', 'user:5'];
  users.get('user:5').friendIds = ['user:1', 'user:2', 'user:4'];
  users.get('user:6').friendIds = ['user:1'];
  follows.add('user:2');
  follows.add('user:4');
  users.forEach(u => {
    u.followerCount = u.friendIds.length * 37 + 12;
  });

  const STORY_SEED = [
    ['user:2', 'TECH', 'Why compilers matter', 'A compiler turns intent into machine code. Relay applies the same idea to GraphQL: it turns what your components need into optimized requests before your app ever runs.'],
    ['user:3', 'TECH', 'Release early, release often', 'Small, frequent releases make it easier to find where a regression came from. The same is true of small, focused fragments.'],
    ['user:4', 'EDUCATION', 'Priority scheduling saved the landing', 'When the guidance computer overloaded, it dropped low-priority tasks and kept flying. Suspense boundaries do the same for your UI.'],
    ['user:5', 'NEWS', 'Verified by hand', 'Before trusting the machine, John Glenn asked for the numbers to be checked by hand. Generated types are your hand-check for GraphQL.'],
    ['user:6', 'EDUCATION', 'On computable numbers', 'A machine that can simulate any other machine. A store that can serve any query.'],
    ['user:2', 'COOKING', 'Nanosecond soup', 'Take one foot of wire. That is how far light travels in a nanosecond. Simmer until you understand latency.'],
    ['user:4', 'TECH', 'Naming the discipline', 'We called it software engineering so it would be taken as seriously as the hardware.'],
    ['user:3', 'NEWS', 'Talk is cheap', 'Show me the code. Or, in our case, show me the fragment.'],
    ['user:5', 'EDUCATION', 'Orbital mechanics for beginners', 'Everything is falling, all the time. Pagination is the same: keep fetching the next edge.'],
    ['user:6', 'TECH', 'Imitation game', 'If a cached response is indistinguishable from a fresh one, does the user care? Fetch policies let you decide.'],
    ['user:2', 'EDUCATION', 'Teaching machines English', 'COBOL was meant to be read by people. GraphQL documents are too.'],
    ['user:4', 'COOKING', 'Moon pie', 'Serves one crew. Best enjoyed after a successful landing.'],
  ];
  STORY_SEED.forEach((seed, i) => {
    const id = `story:${i + 1}`;
    const [posterId, category, title, text] = seed;
    stories.set(id, {
      __typename: 'Story',
      id,
      title,
      summary: text.split('.')[0] + '.',
      text,
      createdAt: new Date(Date.UTC(2026, 0, 30 - i, 12)).toISOString(),
      category,
      thumbnail: makeImage(`https://relay.dev/img/examples/story-${(i % 6) + 1}.svg`, title),
      posterId,
      likeCount: 3 + ((i * 7) % 11),
      commentIds: [],
    });
    users.get(posterId).storyIds.push(id);
  });
  likes.add('story:2');
  likes.add('story:5');

  const COMMENT_SEED = [
    ['story:1', 'user:1', 'Ahead of time is the best time.'],
    ['story:1', 'user:4', 'This is exactly how we thought about the AGC software.'],
    ['story:1', 'user:3', 'Compilers: the original code review.'],
    ['story:2', 'user:2', 'Agreed, small steps.'],
    ['story:3', 'user:1', 'Graceful degradation in 1969!'],
    ['story:3', 'user:5', 'Priorities matter.'],
    ['story:4', 'user:6', 'Trust, but verify.'],
  ];
  COMMENT_SEED.forEach((seed, i) => {
    const id = `comment:${i + 1}`;
    const [storyId, authorId, text] = seed;
    comments.set(id, {
      __typename: 'Comment',
      id,
      text,
      authorId,
      storyId,
      createdAt: new Date(Date.UTC(2026, 1, 1, 8 + i)).toISOString(),
    });
    stories.get(storyId).commentIds.push(id);
  });

  return {users, stories, comments, follows, likes, viewerId: viewer.id, nextId: 1000};
}

// ---------------------------------------------------------------------------
// PubSub
// ---------------------------------------------------------------------------
export function createPubSub() {
  const listeners = new Map();
  return {
    publish(topic, payload) {
      (listeners.get(topic) || []).forEach(fn => fn(payload));
    },
    asyncIterator(topic) {
      const queue = [];
      let resolveNext = null;
      const push = payload => {
        if (resolveNext) {
          resolveNext({value: payload, done: false});
          resolveNext = null;
        } else {
          queue.push(payload);
        }
      };
      const list = listeners.get(topic) || [];
      list.push(push);
      listeners.set(topic, list);
      return {
        next() {
          if (queue.length) {
            return Promise.resolve({value: queue.shift(), done: false});
          }
          return new Promise(resolve => {
            resolveNext = resolve;
          });
        },
        return() {
          listeners.set(topic, (listeners.get(topic) || []).filter(fn => fn !== push));
          return Promise.resolve({value: undefined, done: true});
        },
        throw(error) {
          return Promise.reject(error);
        },
        [Symbol.asyncIterator]() {
          return this;
        },
      };
    },
  };
}

// ---------------------------------------------------------------------------
// Resolvers
// ---------------------------------------------------------------------------
function encodeCursor(index) {
  return `cursor:${index}`;
}
function decodeCursor(cursor) {
  return Number(String(cursor).replace('cursor:', ''));
}

export function connectionFromArray(items, {first, after}, mapNode = x => x) {
  const start = after ? decodeCursor(after) + 1 : 0;
  const size = first == null ? items.length : first;
  const slice = items.slice(start, start + size);
  const edges = slice.map((item, i) => ({cursor: encodeCursor(start + i), node: mapNode(item)}));
  return {
    edges,
    totalCount: items.length,
    pageInfo: {
      hasNextPage: start + size < items.length,
      hasPreviousPage: start > 0,
      startCursor: edges.length ? edges[0].cursor : null,
      endCursor: edges.length ? edges[edges.length - 1].cursor : null,
    },
  };
}

export function createRoot(db, pubsub) {
  const user = id => {
    const u = db.users.get(id);
    if (!u) return null;
    return {
      ...u,
      profilePicture: () => u.profilePicture,
      friends: args => connectionFromArray(u.friendIds.map(fid => db.users.get(fid)), args, user2),
      stories: args => connectionFromArray(u.storyIds.map(sid => db.stories.get(sid)), args, story),
      isFollowing: () => db.follows.has(id),
    };
  };
  // avoid infinite recursion in friends-of-friends by resolving lazily
  const user2 = u => user(u.id);
  const comment = id => {
    const c = db.comments.get(id);
    if (!c) return null;
    return {...c, author: () => user(c.authorId)};
  };
  const story = s => {
    if (!s) return null;
    return {
      ...s,
      poster: () => user(s.posterId),
      doesViewerLike: () => db.likes.has(s.id),
      comments: args => connectionFromArray(s.commentIds.map(cid => db.comments.get(cid)), args, c => comment(c.id)),
    };
  };
  const allStories = () => Array.from(db.stories.values()).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  const viewer = () => ({
    actor: () => user(db.viewerId),
    newsfeed: args => connectionFromArray(allStories(), args, story),
    suggestedUsers: args =>
      connectionFromArray(
        Array.from(db.users.values()).filter(u => u.id !== db.viewerId),
        args,
        user2,
      ),
  });
  return {
    viewer,
    node: ({id}) => {
      if (db.users.has(id)) return user(id);
      if (db.stories.has(id)) return story(db.stories.get(id));
      if (db.comments.has(id)) return comment(id);
      return null;
    },
    user: ({id}) => user(id),
    story: ({id}) => story(db.stories.get(id)),
    topStory: () => story(allStories()[0]),
    newsfeed: args => connectionFromArray(allStories(), args, story),
    search: ({text}) =>
      Array.from(db.users.values())
        .filter(u => u.name.toLowerCase().includes(text.toLowerCase()) || u.username.includes(text.toLowerCase()))
        .map(user2),

    // Mutations
    likeStory: ({id, doesLike}) => {
      const s = db.stories.get(id);
      if (!s) throw new Error(`Unknown story ${id}`);
      const had = db.likes.has(id);
      if (doesLike && !had) {
        db.likes.add(id);
        s.likeCount += 1;
      } else if (!doesLike && had) {
        db.likes.delete(id);
        s.likeCount -= 1;
      }
      const result = story(s);
      pubsub.publish(`storyLikeUpdated:${id}`, {storyLikeUpdated: result});
      return {story: result};
    },
    postComment: ({storyId, text}) => {
      const s = db.stories.get(storyId);
      if (!s) throw new Error(`Unknown story ${storyId}`);
      const id = `comment:${db.nextId++}`;
      db.comments.set(id, {
        __typename: 'Comment',
        id,
        text,
        authorId: db.viewerId,
        storyId,
        createdAt: new Date().toISOString(),
      });
      s.commentIds.push(id);
      const edge = {cursor: encodeCursor(s.commentIds.length - 1), node: comment(id)};
      pubsub.publish(`newComment:${storyId}`, {newComment: edge});
      return {story: story(s), commentEdge: edge};
    },
    followUser: ({id, follow}) => {
      const u = db.users.get(id);
      if (!u) throw new Error(`Unknown user ${id}`);
      if (follow && !db.follows.has(id)) {
        db.follows.add(id);
        u.followerCount += 1;
      } else if (!follow && db.follows.has(id)) {
        db.follows.delete(id);
        u.followerCount -= 1;
      }
      return {user: user(id)};
    },
    updateProfile: ({name, bio}) => {
      const u = db.users.get(db.viewerId);
      if (name != null) u.name = name;
      if (bio != null) u.bio = bio;
      return {user: user(u.id)};
    },

    // Subscriptions
    storyLikeUpdated: ({id}) => pubsub.asyncIterator(`storyLikeUpdated:${id}`),
    newComment: ({storyId}) => pubsub.asyncIterator(`newComment:${storyId}`),
    newStory: () => pubsub.asyncIterator('newStory'),
  };
}

// ---------------------------------------------------------------------------
// Executor
// ---------------------------------------------------------------------------
/**
 * @param {{latency?: number, log?: (message: string, payload?: unknown) => void}} [options]
 */
export function createServer({latency = LATENCY_MS, log = (_message, _payload) => {}} = {}) {
  const schema = buildSchema(schemaSDL);
  const db = createDatabase();
  const pubsub = createPubSub();
  const rootValue = createRoot(db, pubsub);

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  async function executeOperation({text, name, variables, operationKind}) {
    const document = parse(text);
    const errors = validate(schema, document);
    if (errors.length) {
      return {errors: errors.map(e => ({message: e.message}))};
    }
    const vars = variables && Object.keys(variables).length ? ` ${JSON.stringify(variables)}` : '';
    log(`→ ${operationKind ?? 'operation'} ${name ?? ''}${vars}`);
    await wait(latency);
    const result = await execute({schema, document, rootValue, variableValues: variables, operationName: name});
    log(`← ${name ?? ''} ${result.errors ? 'errors' : 'ok'} (${latency}ms)`);
    return JSON.parse(JSON.stringify(result));
  }

  async function subscribeOperation({text, name, variables}) {
    const document = parse(text);
    return subscribe({schema, document, rootValue, variableValues: variables, operationName: name});
  }

  // Simulate a new story arriving every few seconds for the subscription example.
  let ticker = null;
  function startStoryTicker(intervalMs = 5000) {
    if (ticker) return;
    let n = 0;
    ticker = setInterval(() => {
      n += 1;
      const id = `story:${db.nextId++}`;
      const posterId = ['user:2', 'user:3', 'user:4', 'user:5', 'user:6'][n % 5];
      const s = {
        __typename: 'Story',
        id,
        title: `Live update #${n}`,
        summary: 'A story that arrived over a subscription.',
        text: 'This story was pushed by the in-browser GraphQL server to demonstrate subscriptions.',
        createdAt: new Date().toISOString(),
        category: 'NEWS',
        thumbnail: makeImage(`https://relay.dev/img/examples/story-${(n % 6) + 1}.svg`, 'Live story'),
        posterId,
        likeCount: 0,
        commentIds: [],
      };
      db.stories.set(id, s);
      db.users.get(posterId).storyIds.unshift(id);
      const node = rootValue.story({id});
      pubsub.publish('newStory', {newStory: {cursor: `cursor:${id}`, node}});
    }, intervalMs);
  }
  function stopStoryTicker() {
    if (ticker) clearInterval(ticker);
    ticker = null;
  }

  return {schema, db, pubsub, execute: executeOperation, subscribe: subscribeOperation, startStoryTicker, stopStoryTicker};
}
