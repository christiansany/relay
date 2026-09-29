/**
 * @generated SignedSource<<977a323b3d9d1faaf3b1b3b82d2bc024>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type MutationOptimisticAppQuery$variables = Record<PropertyKey, never>;
export type MutationOptimisticAppQuery$data = {
  readonly topStory: {
    readonly title: string;
    readonly " $fragmentSpreads": FragmentRefs<"MutationOptimisticLikeButton_story">;
  } | null | undefined;
};
export type MutationOptimisticAppQuery = {
  response: MutationOptimisticAppQuery$data;
  variables: MutationOptimisticAppQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "title",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "MutationOptimisticAppQuery",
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
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "MutationOptimisticLikeButton_story"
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
    "name": "MutationOptimisticAppQuery",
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
    ]
  },
  "params": {
    "cacheID": "354cbf70f3692249efa9c9a4363bdbc8",
    "id": null,
    "metadata": {},
    "name": "MutationOptimisticAppQuery",
    "operationKind": "query",
    "text": "query MutationOptimisticAppQuery {\n  topStory {\n    title\n    ...MutationOptimisticLikeButton_story\n    id\n  }\n}\n\nfragment MutationOptimisticLikeButton_story on Story {\n  id\n  likeCount\n  doesViewerLike\n}\n"
  }
};
})();

(node as any).hash = "e8ab98de40be8d2687c8a474751f6a1f";

export default node;
