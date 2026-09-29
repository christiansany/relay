/**
 * @generated SignedSource<<72599dbecee3c5c9b3cde70a13a11383>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type FragmentsBasicPosterByline_user$data = {
  readonly name: string;
  readonly profilePicture: {
    readonly uri: string;
  } | null | undefined;
  readonly " $fragmentType": "FragmentsBasicPosterByline_user";
};
export type FragmentsBasicPosterByline_user$key = {
  readonly " $data"?: FragmentsBasicPosterByline_user$data;
  readonly " $fragmentSpreads": FragmentRefs<"FragmentsBasicPosterByline_user">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "FragmentsBasicPosterByline_user",
  "selections": [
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
      "concreteType": "Image",
      "kind": "LinkedField",
      "name": "profilePicture",
      "plural": false,
      "selections": [
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "uri",
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "User",
  "abstractKey": null
};

(node as any).hash = "6be10cba789cb147c1cedde64ba03847";

export default node;
