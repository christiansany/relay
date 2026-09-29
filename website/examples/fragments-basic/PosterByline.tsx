import {graphql, useFragment} from 'react-relay';
import type {FragmentsBasicPosterByline_user$key} from './__generated__/FragmentsBasicPosterByline_user.graphql';

type Props = {
  poster: FragmentsBasicPosterByline_user$key;
};

export default function PosterByline({poster}: Props) {
  const data = useFragment(
    graphql`
      fragment FragmentsBasicPosterByline_user on User {
        name
        profilePicture {
          uri
        }
      }
    `,
    poster,
  );
  return (
    <div className="row">
      <img className="avatar" src={data.profilePicture?.uri} alt="" />
      <span className="muted">by {data.name}</span>
    </div>
  );
}
