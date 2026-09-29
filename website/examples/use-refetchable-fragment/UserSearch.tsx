import {useState, useTransition} from 'react';
import {graphql, useRefetchableFragment} from 'react-relay';
import type {UseRefetchableFragmentUserSearch_query$key} from './__generated__/UseRefetchableFragmentUserSearch_query.graphql';

type Props = {
  query: UseRefetchableFragmentUserSearch_query$key;
};

export default function UserSearch({query}: Props) {
  const [data, refetch] = useRefetchableFragment(
    graphql`
      fragment UseRefetchableFragmentUserSearch_query on Query
      @argumentDefinitions(text: {type: "String!"})
      @refetchable(queryName: "UseRefetchableFragmentUserSearchRefetchQuery") {
        search(text: $text) {
          id
          name
          username
        }
      }
    `,
    query,
  );
  const [text, setText] = useState('');
  const [isPending, startTransition] = useTransition();

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const nextText = event.target.value;
    setText(nextText);
    // Refetch the fragment with the new variable. Wrapping the call in a
    // transition keeps the current list on screen instead of suspending.
    startTransition(() => {
      refetch({text: nextText});
    });
  }

  return (
    <div className="stack">
      <input
        value={text}
        onChange={onChange}
        placeholder="Search people by name"
        aria-label="Search people"
      />
      <ul className="stack" style={{opacity: isPending ? 0.5 : 1}}>
        {data.search.map(user => (
          <li key={user.id} className="card row">
            <div className="avatar" />
            <div>
              <strong>{user.name}</strong>
              <div className="muted">@{user.username}</div>
            </div>
          </li>
        ))}
        {data.search.length === 0 ? <li className="muted">No one matches.</li> : null}
      </ul>
    </div>
  );
}
