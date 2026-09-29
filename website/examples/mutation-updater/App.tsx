import {graphql, useLazyLoadQuery} from 'react-relay';
import SuggestedUsers from './SuggestedUsers';
import type {MutationUpdaterAppQuery} from './__generated__/MutationUpdaterAppQuery.graphql';

export default function App() {
  const data = useLazyLoadQuery<MutationUpdaterAppQuery>(
    graphql`
      query MutationUpdaterAppQuery {
        viewer {
          ...MutationUpdaterSuggestedUsers_viewer
        }
      }
    `,
    {},
  );
  return (
    <div className="stack">
      <h2>People you may know</h2>
      <SuggestedUsers viewer={data.viewer} />
    </div>
  );
}
