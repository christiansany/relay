import {graphql, useLazyLoadQuery} from 'react-relay';
import type {RefreshQueryTopStoryQuery} from './__generated__/RefreshQueryTopStoryQuery.graphql';

type Props = {
  fetchKey: number;
};

export default function TopStory({fetchKey}: Props) {
  const data = useLazyLoadQuery<RefreshQueryTopStoryQuery>(
    graphql`
      query RefreshQueryTopStoryQuery {
        topStory {
          title
          likeCount
          comments(first: 10) {
            totalCount
          }
          poster {
            name
          }
        }
      }
    `,
    {},
    {fetchKey, fetchPolicy: 'network-only'},
  );
  const story = data.topStory;
  if (story == null) {
    return <p>No stories yet.</p>;
  }
  return (
    <div className="card">
      <h2>{story.title}</h2>
      <p className="muted">by {story.poster.name}</p>
      <p>
        {story.likeCount} likes · {story.comments.totalCount} comments
      </p>
    </div>
  );
}
