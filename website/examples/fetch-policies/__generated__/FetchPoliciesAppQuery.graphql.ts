/**
 * @generated SignedSource<<560e1bf9bdadc0a47236a5d5ed543f29>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type FetchPoliciesAppQuery$variables = Record<PropertyKey, never>;
export type FetchPoliciesAppQuery$data = {
  readonly topStory: {
    readonly createdAt: string;
    readonly likeCount: number;
    readonly title: string;
  } | null | undefined;
};
export type FetchPoliciesAppQuery = {
  response: FetchPoliciesAppQuery$data;
  variables: FetchPoliciesAppQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "title",
  "storageKey": null
},
v1 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "createdAt",
  "storageKey": null
},
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "likeCount",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "FetchPoliciesAppQuery",
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "Story",
        "kind": "LinkedField",
        "name": "topStory",
        "plural": false,
        "selections": [
          (v0/*:: as any*/),
          (v1/*:: as any*/),
          (v2/*:: as any*/)
        ],
        "storageKey": null
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "FetchPoliciesAppQuery",
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "Story",
        "kind": "LinkedField",
        "name": "topStory",
        "plural": false,
        "selections": [
          (v0/*:: as any*/),
          (v1/*:: as any*/),
          (v2/*:: as any*/),
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "id",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "37ad610446e2bd0bff3c0eb9c40d6b99",
    "id": null,
    "metadata": {},
    "name": "FetchPoliciesAppQuery",
    "operationKind": "query",
    "text": "query FetchPoliciesAppQuery {\n  topStory {\n    title\n    createdAt\n    likeCount\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "49e602ce31356c7680a15ec33588d6b7";

export default node;
