import {useTransition} from 'react';
import {graphql, useRefetchableFragment} from 'react-relay';
import type {RefetchableBasicFriendsList_user$key} from './__generated__/RefetchableBasicFriendsList_user.graphql';
import type {RefetchableBasicFriendsListRefetchQuery} from './__generated__/RefetchableBasicFriendsListRefetchQuery.graphql';

type Props = {
  user: RefetchableBasicFriendsList_user$key;
};

export default function FriendsList({user}: Props) {
  const [data, refetch] = useRefetchableFragment<
    RefetchableBasicFriendsListRefetchQuery,
    RefetchableBasicFriendsList_user$key
  >(
    graphql`
      fragment RefetchableBasicFriendsList_user on User
      @argumentDefinitions(count: {type: "Int", defaultValue: 2})
      @refetchable(queryName: "RefetchableBasicFriendsListRefetchQuery") {
        name
        friends(first: $count) {
          totalCount
          edges {
            node {
              id
              name
            }
          }
        }
      }
    `,
    user,
  );
  const [isPending, startTransition] = useTransition();

  function showFriends(count: number) {
    // The transition keeps the current list on screen while the
    // refetch is in flight instead of showing a Suspense fallback.
    startTransition(() => {
      refetch({count});
    });
  }

  const shown = data.friends.edges.length;
  return (
    <div className="stack">
      <h2>
        {data.name}'s friends ({shown} of {data.friends.totalCount})
      </h2>
      <div className="stack" style={{opacity: isPending ? 0.5 : 1}}>
        {data.friends.edges.map(edge => (
          <div key={edge.node.id} className="card">
            {edge.node.name}
          </div>
        ))}
      </div>
      <div className="row">
        <button onClick={() => showFriends(2)} disabled={isPending}>
          Show 2
        </button>
        <button className="primary" onClick={() => showFriends(5)} disabled={isPending}>
          Show 5
        </button>
      </div>
    </div>
  );
}
