import {graphql, useLazyLoadQuery} from 'react-relay';
import type {ErrorStatesStoryQuery} from './__generated__/ErrorStatesStoryQuery.graphql';

type Props = {
  id: string;
};

export default function Story({id}: Props) {
  // @required(action: THROW) turns a null `story` into an error that the
  // nearest error boundary catches, so this component never has to handle
  // the missing case itself.
  const data = useLazyLoadQuery<ErrorStatesStoryQuery>(
    graphql`
      query ErrorStatesStoryQuery($id: ID!) {
        story(id: $id) @required(action: THROW) {
          title
          text
          poster {
            name
          }
        }
      }
    `,
    {id},
  );
  return (
    <div className="card">
      <h2>{data.story.title}</h2>
      <p className="muted">by {data.story.poster.name}</p>
      <p>{data.story.text}</p>
    </div>
  );
}
