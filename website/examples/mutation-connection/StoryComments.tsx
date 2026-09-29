import {type FormEvent, useState} from 'react';
import {graphql, useFragment, useMutation} from 'react-relay';
import type {MutationConnectionStoryComments_story$key} from './__generated__/MutationConnectionStoryComments_story.graphql';
import type {MutationConnectionPostCommentMutation} from './__generated__/MutationConnectionPostCommentMutation.graphql';

type Props = {
  story: MutationConnectionStoryComments_story$key;
};

export default function StoryComments({story}: Props) {
  const [text, setText] = useState('');
  const data = useFragment(
    graphql`
      fragment MutationConnectionStoryComments_story on Story {
        id
        comments(first: 10) @connection(key: "MutationConnectionStoryComments_comments") {
          __id
          edges {
            node {
              id
              text
              author {
                name
              }
            }
          }
        }
      }
    `,
    story,
  );
  const [commitComment, isInFlight] = useMutation<MutationConnectionPostCommentMutation>(graphql`
    mutation MutationConnectionPostCommentMutation(
      $storyId: ID!
      $text: String!
      $connections: [ID!]!
    ) {
      postComment(storyId: $storyId, text: $text) {
        commentEdge @appendEdge(connections: $connections) {
          cursor
          node {
            id
            text
            author {
              name
            }
          }
        }
      }
    }
  `);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (text.trim() === '') return;
    commitComment({
      variables: {
        storyId: data.id,
        text,
        // The connection's __id tells the mutation which connection record to append to.
        connections: [data.comments.__id],
      },
    });
    setText('');
  }

  return (
    <div className="stack">
      {data.comments.edges.map(edge => (
        <div key={edge.node.id} className="row">
          <div className="avatar" />
          <div>
            <strong>{edge.node.author.name}</strong>
            <div>{edge.node.text}</div>
          </div>
        </div>
      ))}
      <form className="row" onSubmit={onSubmit}>
        <input
          value={text}
          onChange={event => setText(event.target.value)}
          placeholder="Add a comment…"
        />
        <button className="primary" type="submit" disabled={isInFlight}>
          Post
        </button>
      </form>
    </div>
  );
}
