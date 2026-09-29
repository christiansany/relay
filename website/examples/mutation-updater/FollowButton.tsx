import {graphql, useFragment, useMutation} from 'react-relay';
import type {MutationUpdaterFollowButton_user$key} from './__generated__/MutationUpdaterFollowButton_user.graphql';
import type {MutationUpdaterFollowButtonMutation} from './__generated__/MutationUpdaterFollowButtonMutation.graphql';

type Props = {
  user: MutationUpdaterFollowButton_user$key;
};

export default function FollowButton({user}: Props) {
  const data = useFragment(
    graphql`
      fragment MutationUpdaterFollowButton_user on User {
        id
        name
        followerCount
        isFollowing
      }
    `,
    user,
  );
  const [commitFollow, isInFlight] = useMutation<MutationUpdaterFollowButtonMutation>(graphql`
    mutation MutationUpdaterFollowButtonMutation($id: ID!, $follow: Boolean!) {
      followUser(id: $id, follow: $follow) {
        user {
          id
        }
      }
    }
  `);

  function onClick() {
    const follow = !data.isFollowing;
    commitFollow({
      variables: {id: data.id, follow},
      // The mutation response only selects `user.id`, so `followerCount` and
      // `isFollowing` are updated imperatively instead of being read back
      // from the server.
      updater: store => {
        const user = store.get(data.id);
        if (user == null) return;
        const followerCount = user.getValue('followerCount') as number;
        user.setValue(follow, 'isFollowing');
        user.setValue(followerCount + (follow ? 1 : -1), 'followerCount');
      },
    });
  }

  return (
    <div className="row">
      <div>
        <strong>{data.name}</strong>
        <div className="muted">
          {data.followerCount} {data.followerCount === 1 ? 'follower' : 'followers'}
        </div>
      </div>
      <button
        className={data.isFollowing ? '' : 'primary'}
        onClick={onClick}
        disabled={isInFlight}
      >
        {data.isFollowing ? 'Following' : 'Follow'}
      </button>
    </div>
  );
}
