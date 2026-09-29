import {graphql, useLazyLoadQuery} from 'react-relay';
import type {RequiredDirectiveAppQuery} from './__generated__/RequiredDirectiveAppQuery.graphql';

export default function App() {
  const data = useLazyLoadQuery<RequiredDirectiveAppQuery>(
    graphql`
      query RequiredDirectiveAppQuery {
        topStory {
          title
          # summary is nullable in the schema, but this card cannot render
          # without it. If it is null, Relay logs and makes topStory null.
          summary @required(action: LOG)
          poster {
            name
          }
        }
        # There is no story with this id, so the server returns null.
        # @catch wraps whatever comes back in a Result object.
        missing: story(id: "missing") @catch {
          title
        }
        # @required(action: THROW) inside a @catch does not throw: the error
        # bubbles up to the nearest @catch and becomes {ok: false, errors}.
        ... @alias(as: "strict") @catch {
          story(id: "missing") @required(action: THROW) {
            title
          }
        }
      }
    `,
    {},
  );

  return (
    <div>
      <section className="card">
        <h3>@required(action: LOG)</h3>
        {data.topStory == null ? (
          <p className="muted">The top story has no summary, so topStory is null.</p>
        ) : (
          <>
            <h2>{data.topStory.title}</h2>
            <p className="muted">by {data.topStory.poster.name}</p>
            {/* No null check needed: summary is typed as string. */}
            <p>{data.topStory.summary}</p>
          </>
        )}
      </section>

      <section className="card">
        <h3>@catch on a field that is null</h3>
        <pre>{JSON.stringify(data.missing, null, 2)}</pre>
      </section>

      <section className="card">
        <h3>@catch around @required(action: THROW)</h3>
        <pre>{JSON.stringify(data.strict, null, 2)}</pre>
      </section>
    </div>
  );
}
