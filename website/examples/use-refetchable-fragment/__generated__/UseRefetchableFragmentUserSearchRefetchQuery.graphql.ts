/**
 * @generated SignedSource<<e55ef4aa3683ac731cd9a5309be6c96e>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type UseRefetchableFragmentUserSearchRefetchQuery$variables = {
  text: string;
};
export type UseRefetchableFragmentUserSearchRefetchQuery$data = {
  readonly " $fragmentSpreads": FragmentRefs<"UseRefetchableFragmentUserSearch_query">;
};
export type UseRefetchableFragmentUserSearchRefetchQuery = {
  response: UseRefetchableFragmentUserSearchRefetchQuery$data;
  variables: UseRefetchableFragmentUserSearchRefetchQuery$variables;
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
    "name": "UseRefetchableFragmentUserSearchRefetchQuery",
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
    "name": "UseRefetchableFragmentUserSearchRefetchQuery",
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
    "cacheID": "270914e8764bf43062b2e1fcfb6885e0",
    "id": null,
    "metadata": {},
    "name": "UseRefetchableFragmentUserSearchRefetchQuery",
    "operationKind": "query",
    "text": "query UseRefetchableFragmentUserSearchRefetchQuery(\n  $text: String!\n) {\n  ...UseRefetchableFragmentUserSearch_query_1EemdR\n}\n\nfragment UseRefetchableFragmentUserSearch_query_1EemdR on Query {\n  search(text: $text) {\n    id\n    name\n    username\n  }\n}\n"
  }
};
})();

(node as any).hash = "a78c1f86ac28782aedb026db38f07486";

export default node;
