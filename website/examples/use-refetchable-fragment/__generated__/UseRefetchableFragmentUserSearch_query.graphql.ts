/**
 * @generated SignedSource<<d0a4d749faa020e2d4aabc940553625f>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type UseRefetchableFragmentUserSearch_query$data = {
  readonly search: ReadonlyArray<{
    readonly id: string;
    readonly name: string;
    readonly username: string;
  }>;
  readonly " $fragmentType": "UseRefetchableFragmentUserSearch_query";
};
export type UseRefetchableFragmentUserSearch_query$key = {
  readonly " $data"?: UseRefetchableFragmentUserSearch_query$data;
  readonly " $fragmentSpreads": FragmentRefs<"UseRefetchableFragmentUserSearch_query">;
};

import UseRefetchableFragmentUserSearchRefetchQuery_graphql from './UseRefetchableFragmentUserSearchRefetchQuery.graphql';

const node: ReaderFragment = {
  "argumentDefinitions": [
    {
      "defaultValue": null,
      "kind": "LocalArgument",
      "name": "text"
    }
  ],
  "kind": "Fragment",
  "metadata": {
    "refetch": {
      "connection": null,
      "fragmentPathInResult": [],
      "operation": UseRefetchableFragmentUserSearchRefetchQuery_graphql
    }
  },
  "name": "UseRefetchableFragmentUserSearch_query",
  "selections": [
    {
      "alias": null,
      "args": [
        {
          "kind": "Variable",
          "name": "text",
          "variableName": "text"
        }
      ],
      "concreteType": "User",
      "kind": "LinkedField",
      "name": "search",
      "plural": true,
      "selections": [
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "id",
          "storageKey": null
        },
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "name",
          "storageKey": null
        },
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "username",
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "Query",
  "abstractKey": null
};

(node as any).hash = "a78c1f86ac28782aedb026db38f07486";

export default node;
