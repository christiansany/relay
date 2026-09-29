import {graphql, useFragment, useMutation} from 'react-relay';
import type {MutationOptimisticLikeButton_story$key} from './__generated__/MutationOptimisticLikeButton_story.graphql';
import type {MutationOptimisticLikeButtonMutation} from './__generated__/MutationOptimisticLikeButtonMutation.graphql';

type Props = {
  story: MutationOptimisticLikeButton_story$key;
};

export default function LikeButton({story}: Props) {
  const data = useFragment(
    graphql`
      fragment MutationOptimisticLikeButton_story on Story {
        id
        likeCount
        doesViewerLike
      }
    `,
    story,
  );
  const [commitLike, isInFlight] = useMutation<MutationOptimisticLikeButtonMutation>(graphql`
    mutation MutationOptimisticLikeButtonMutation($id: ID!, $doesLike: Boolean!) {
      likeStory(id: $id, doesLike: $doesLike) {
        story {
          id
          likeCount
          doesViewerLike
        }
      }
    }
  `);

  function onClick() {
    const doesLike = !data.doesViewerLike;
    commitLike({
      variables: {id: data.id, doesLike},
      optimisticResponse: {
        likeStory: {
          story: {
            id: data.id,
            doesViewerLike: doesLike,
            likeCount: data.likeCount + (doesLike ? 1 : -1),
          },
        },
      },
    });
  }

  return (
    <div className="row">
      <button className={data.doesViewerLike ? 'primary' : ''} onClick={onClick}>
        {data.doesViewerLike ? '♥ Liked' : '♡ Like'}
      </button>
      <span>
        {data.likeCount} {data.likeCount === 1 ? 'like' : 'likes'}
      </span>
      {isInFlight ? <span className="muted">saving…</span> : null}
    </div>
  );
}
