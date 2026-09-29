// A Relay Environment whose network layer talks to the in-browser GraphQL
// server (server.js). Replace `fetchFn` with a real `fetch` in your app.
import {Environment, Network, Observable, RecordSource, Store} from 'relay-runtime';
import type {FetchFunction, SubscribeFunction} from 'relay-runtime';
import {createServer} from './server';

export const server = createServer({
  // Request/response lines show up in the sandbox console.
  log: (message: string) => {
    console.log(message);
  },
});

const fetchFn: FetchFunction = (request, variables) => {
  return Observable.from(
    server.execute({
      text: request.text ?? '',
      name: request.name,
      variables,
      operationKind: request.operationKind,
    }) as Promise<any>,
  );
};

const subscribeFn: SubscribeFunction = (request, variables) => {
  return Observable.create(sink => {
    let active = true;
    let iterator: AsyncIterator<any> | null = null;
    server
      .subscribe({text: request.text ?? '', name: request.name, variables})
      .then(async (result: any) => {
        if (!active) return;
        if (result && typeof result.next === 'function') {
          iterator = result;
          for await (const payload of result) {
            if (!active) break;
            sink.next(payload);
          }
        } else {
          sink.next(result);
        }
      })
      .catch(error => sink.error(error));
    return () => {
      active = false;
      if (iterator && iterator.return) iterator.return();
    };
  });
};

export function createEnvironment() {
  return new Environment({
    network: Network.create(fetchFn, subscribeFn),
    store: new Store(new RecordSource()),
  });
}

export const environment = createEnvironment();
