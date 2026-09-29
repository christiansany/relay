/**
 * @generated SignedSource<<e4adfa5c7a9237bc58781b3d2dcb16ed>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type MutationUpdaterFollowButton_user$data = {
  readonly followerCount: number;
  readonly id: string;
  readonly isFollowing: boolean;
  readonly name: string;
  readonly " $fragmentType": "MutationUpdaterFollowButton_user";
};
export type MutationUpdaterFollowButton_user$key = {
  readonly " $data"?: MutationUpdaterFollowButton_user$data;
  readonly " $fragmentSpreads": FragmentRefs<"MutationUpdaterFollowButton_user">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "MutationUpdaterFollowButton_user",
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
  "type": "User",
  "abstractKey": null
};

(node as any).hash = "0a3067684a2f321feb8385cef95e3b1f";

export default node;
