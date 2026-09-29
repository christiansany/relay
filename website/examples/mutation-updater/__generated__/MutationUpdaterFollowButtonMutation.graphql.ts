/**
 * @generated SignedSource<<8d2a60057fc8b23b7f8eb58996fdbf8c>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type MutationUpdaterFollowButtonMutation$variables = {
  follow: boolean;
  id: string;
};
export type MutationUpdaterFollowButtonMutation$data = {
  readonly followUser: {
    readonly user: {
      readonly id: string;
    };
  };
};
export type MutationUpdaterFollowButtonMutation = {
  response: MutationUpdaterFollowButtonMutation$data;
  variables: MutationUpdaterFollowButtonMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "follow"
},
v1 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "id"
},
v2 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "follow",
        "variableName": "follow"
      },
      {
        "kind": "Variable",
        "name": "id",
        "variableName": "id"
      }
    ],
    "concreteType": "FollowUserPayload",
    "kind": "LinkedField",
    "name": "followUser",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "User",
        "kind": "LinkedField",
        "name": "user",
        "plural": false,
        "selections": [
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
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": [
      (v0/*:: as any*/),
      (v1/*:: as any*/)
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "MutationUpdaterFollowButtonMutation",
    "selections": (v2/*:: as any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [
      (v1/*:: as any*/),
      (v0/*:: as any*/)
    ],
    "kind": "Operation",
    "name": "MutationUpdaterFollowButtonMutation",
    "selections": (v2/*:: as any*/)
  },
  "params": {
    "cacheID": "a1d650c563b6d554c784a2d1614b4957",
    "id": null,
    "metadata": {},
    "name": "MutationUpdaterFollowButtonMutation",
    "operationKind": "mutation",
    "text": "mutation MutationUpdaterFollowButtonMutation(\n  $id: ID!\n  $follow: Boolean!\n) {\n  followUser(id: $id, follow: $follow) {\n    user {\n      id\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "429c87119447986f631b2986b66674cb";

export default node;
