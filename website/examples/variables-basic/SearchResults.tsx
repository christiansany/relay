import {graphql, useLazyLoadQuery} from 'react-relay';
import type {VariablesBasicSearchResultsQuery} from './__generated__/VariablesBasicSearchResultsQuery.graphql';

type Props = {
  text: string;
};

export default function SearchResults({text}: Props) {
  const data = useLazyLoadQuery<VariablesBasicSearchResultsQuery>(
    graphql`
      query VariablesBasicSearchResultsQuery($text: String!) {
        search(text: $text) {
          id
          name
          username
        }
      }
    `,
    {text},
  );
  if (data.search.length === 0) {
    return <p className="muted">No one matches “{text}”.</p>;
  }
  return (
    <div className="stack">
      {data.search.map(user => (
        <div key={user.id} className="card row">
          <div className="avatar" />
          <div>
            <strong>{user.name}</strong>
            <div className="muted">@{user.username}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
