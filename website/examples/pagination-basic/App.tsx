import {graphql, useLazyLoadQuery} from 'react-relay';
import FriendsList from './FriendsList';
import type {PaginationBasicAppQuery} from './__generated__/PaginationBasicAppQuery.graphql';

export default function App() {
  const data = useLazyLoadQuery<PaginationBasicAppQuery>(
    graphql`
      query PaginationBasicAppQuery {
        viewer {
          actor {
            name
            ...PaginationBasicFriendsList_user
          }
        }
      }
    `,
    {},
  );
  return (
    <div className="stack">
      <h2>{data.viewer.actor.name}'s friends</h2>
      <FriendsList user={data.viewer.actor} />
    </div>
  );
}
