import {graphql, useLazyLoadQuery} from 'react-relay';
import UserSearch from './UserSearch';
import type {UseRefetchableFragmentAppQuery} from './__generated__/UseRefetchableFragmentAppQuery.graphql';

export default function App() {
  const data = useLazyLoadQuery<UseRefetchableFragmentAppQuery>(
    graphql`
      query UseRefetchableFragmentAppQuery($text: String!) {
        ...UseRefetchableFragmentUserSearch_query @arguments(text: $text)
      }
    `,
    {text: ''},
  );
  return <UserSearch query={data} />;
}
