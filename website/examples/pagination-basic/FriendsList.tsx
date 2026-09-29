import {graphql, usePaginationFragment} from 'react-relay';
import type {PaginationBasicFriendsList_user$key} from './__generated__/PaginationBasicFriendsList_user.graphql';

type Props = {
  user: PaginationBasicFriendsList_user$key;
};

export default function FriendsList({user}: Props) {
  const {data, loadNext, hasNext, isLoadingNext} = usePaginationFragment(
    graphql`
      fragment PaginationBasicFriendsList_user on User
      @argumentDefinitions(
        count: {type: "Int", defaultValue: 2}
        cursor: {type: "String"}
      )
      @refetchable(queryName: "PaginationBasicFriendsListPaginationQuery") {
        friends(first: $count, after: $cursor)
          @connection(key: "PaginationBasicFriendsList_user_friends") {
          edges {
            node {
              id
              name
              username
            }
          }
        }
      }
    `,
    user,
  );
  return (
    <div className="stack">
      {data.friends.edges.map(edge => (
        <div key={edge.node.id} className="card row">
          <div className="avatar" />
          <div>
            <strong>{edge.node.name}</strong>
            <div className="muted">@{edge.node.username}</div>
          </div>
        </div>
      ))}
      {hasNext ? (
        <button className="primary" onClick={() => loadNext(2)} disabled={isLoadingNext}>
          {isLoadingNext ? 'Loading…' : 'Load more'}
        </button>
      ) : (
        <p className="muted">You have seen all friends.</p>
      )}
    </div>
  );
}
