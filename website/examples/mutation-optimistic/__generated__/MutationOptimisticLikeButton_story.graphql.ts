/**
 * @generated SignedSource<<1de433385976d5103359cfcd56be1784>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type MutationOptimisticLikeButton_story$data = {
  readonly doesViewerLike: boolean;
  readonly id: string;
  readonly likeCount: number;
  readonly " $fragmentType": "MutationOptimisticLikeButton_story";
};
export type MutationOptimisticLikeButton_story$key = {
  readonly " $data"?: MutationOptimisticLikeButton_story$data;
  readonly " $fragmentSpreads": FragmentRefs<"MutationOptimisticLikeButton_story">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "MutationOptimisticLikeButton_story",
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
  "type": "Story",
  "abstractKey": null
};

(node as any).hash = "3c4961f4d5b51fee2a16be41ff290cde";

export default node;
