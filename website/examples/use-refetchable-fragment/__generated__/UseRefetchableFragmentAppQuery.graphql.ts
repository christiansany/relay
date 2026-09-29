/**
 * @generated SignedSource<<d35ef73ad81f83e78db156041759649b>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type UseRefetchableFragmentAppQuery$variables = {
  text: string;
};
export type UseRefetchableFragmentAppQuery$data = {
  readonly " $fragmentSpreads": FragmentRefs<"UseRefetchableFragmentUserSearch_query">;
};
export type UseRefetchableFragmentAppQuery = {
  response: UseRefetchableFragmentAppQuery$data;
  variables: UseRefetchableFragmentAppQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "text"
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "text",
    "variableName": "text"
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*:: as any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "UseRefetchableFragmentAppQuery",
    "selections": [
      {
        "args": (v1/*:: as any*/),
        "kind": "FragmentSpread",
        "name": "UseRefetchableFragmentUserSearch_query"
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*:: as any*/),
    "kind": "Operation",
    "name": "UseRefetchableFragmentAppQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*:: as any*/),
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
    ]
  },
  "params": {
    "cacheID": "b38d1f642d6c88244bee9b5af4937c56",
    "id": null,
    "metadata": {},
    "name": "UseRefetchableFragmentAppQuery",
    "operationKind": "query",
    "text": "query UseRefetchableFragmentAppQuery(\n  $text: String!\n) {\n  ...UseRefetchableFragmentUserSearch_query_1EemdR\n}\n\nfragment UseRefetchableFragmentUserSearch_query_1EemdR on Query {\n  search(text: $text) {\n    id\n    name\n    username\n  }\n}\n"
  }
};
})();

(node as any).hash = "29ee7ada86996072d31373c8da48acb7";

export default node;
