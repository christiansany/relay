import {graphql, useFragment} from 'react-relay';
import PosterByline from './PosterByline';
import type {FragmentsBasicStory_story$key} from './__generated__/FragmentsBasicStory_story.graphql';

type Props = {
  story: FragmentsBasicStory_story$key;
};

export default function Story({story}: Props) {
  const data = useFragment(
    graphql`
      fragment FragmentsBasicStory_story on Story {
        title
        summary
        poster {
          ...FragmentsBasicPosterByline_user
        }
      }
    `,
    story,
  );
  return (
    <div className="card">
      <h2>{data.title}</h2>
      <PosterByline poster={data.poster} />
      <p>{data.summary}</p>
    </div>
  );
}
