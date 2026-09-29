/**
 * @generated SignedSource<<4bbba6a9f529c4e89864ba976a0a6fb7>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type MutationOptimisticLikeButtonMutation$variables = {
  doesLike: boolean;
  id: string;
};
export type MutationOptimisticLikeButtonMutation$data = {
  readonly likeStory: {
    readonly story: {
      readonly doesViewerLike: boolean;
      readonly id: string;
      readonly likeCount: number;
    };
  };
};
export type MutationOptimisticLikeButtonMutation = {
  response: MutationOptimisticLikeButtonMutation$data;
  variables: MutationOptimisticLikeButtonMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "doesLike"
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
        "name": "doesLike",
        "variableName": "doesLike"
      },
      {
        "kind": "Variable",
        "name": "id",
        "variableName": "id"
      }
    ],
    "concreteType": "LikeStoryPayload",
    "kind": "LinkedField",
    "name": "likeStory",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "Story",
        "kind": "LinkedField",
        "name": "story",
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
            "name": "likeCount",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "doesViewerLike",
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
    "name": "MutationOptimisticLikeButtonMutation",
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
    "name": "MutationOptimisticLikeButtonMutation",
    "selections": (v2/*:: as any*/)
  },
  "params": {
    "cacheID": "1aea701957638ba8a4a4e4c8d9599ed0",
    "id": null,
    "metadata": {},
    "name": "MutationOptimisticLikeButtonMutation",
    "operationKind": "mutation",
    "text": "mutation MutationOptimisticLikeButtonMutation(\n  $id: ID!\n  $doesLike: Boolean!\n) {\n  likeStory(id: $id, doesLike: $doesLike) {\n    story {\n      id\n      likeCount\n      doesViewerLike\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "98efdf5659915a483e56a32d0973e504";

export default node;
