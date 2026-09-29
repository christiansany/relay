/**
 * @generated SignedSource<<da6695bdb3c81110145696ddb5a37807>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type MutationUpdaterAppQuery$variables = Record<PropertyKey, never>;
export type MutationUpdaterAppQuery$data = {
  readonly viewer: {
    readonly " $fragmentSpreads": FragmentRefs<"MutationUpdaterSuggestedUsers_viewer">;
  };
};
export type MutationUpdaterAppQuery = {
  response: MutationUpdaterAppQuery$data;
  variables: MutationUpdaterAppQuery$variables;
};

const node: ConcreteRequest = {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "MutationUpdaterAppQuery",
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "Viewer",
        "kind": "LinkedField",
        "name": "viewer",
        "plural": false,
        "selections": [
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "MutationUpdaterSuggestedUsers_viewer"
          }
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
    "name": "MutationUpdaterAppQuery",
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "Viewer",
        "kind": "LinkedField",
        "name": "viewer",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": [
              {
                "kind": "Literal",
                "name": "first",
                "value": 3
              }
            ],
            "concreteType": "UserConnection",
            "kind": "LinkedField",
            "name": "suggestedUsers",
            "plural": false,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "UserEdge",
                "kind": "LinkedField",
                "name": "edges",
                "plural": true,
                "selections": [
                  {
                    "alias": null,
                    "args": null,
                    "concreteType": "User",
                    "kind": "LinkedField",
                    "name": "node",
                    "plural": false,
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
                        "name": "followerCount",
                        "storageKey": null
                      },
                      {
                        "alias": null,
                        "args": null,
                        "kind": "ScalarField",
                        "name": "isFollowing",
                        "storageKey": null
                      }
                    ],
                    "storageKey": null
                  }
                ],
                "storageKey": null
              }
            ],
            "storageKey": "suggestedUsers(first:3)"
          }
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "f630b34ecdaefa7b1a77519ac488d932",
    "id": null,
    "metadata": {},
    "name": "MutationUpdaterAppQuery",
    "operationKind": "query",
    "text": "query MutationUpdaterAppQuery {\n  viewer {\n    ...MutationUpdaterSuggestedUsers_viewer\n  }\n}\n\nfragment MutationUpdaterFollowButton_user on User {\n  id\n  name\n  followerCount\n  isFollowing\n}\n\nfragment MutationUpdaterSuggestedUsers_viewer on Viewer {\n  suggestedUsers(first: 3) {\n    edges {\n      node {\n        id\n        ...MutationUpdaterFollowButton_user\n      }\n    }\n  }\n}\n"
  }
};

(node as any).hash = "3c46d1b55553b664d11f7ee1a071c7b0";

export default node;
