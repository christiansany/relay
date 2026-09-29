import {graphql, useLazyLoadQuery} from 'react-relay';
import FriendsList from './FriendsList';
import type {RefetchableBasicAppQuery} from './__generated__/RefetchableBasicAppQuery.graphql';

export default function App() {
  const data = useLazyLoadQuery<RefetchableBasicAppQuery>(
    graphql`
      query RefetchableBasicAppQuery {
        viewer {
          actor {
            ...RefetchableBasicFriendsList_user
          }
        }
      }
    `,
    {},
  );
  return <FriendsList user={data.viewer.actor} />;
}
