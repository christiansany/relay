/**
 * @generated SignedSource<<3b0b23154bf936771e9ffd7d77c0f4a7>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type MutationUpdaterSuggestedUsers_viewer$data = {
  readonly suggestedUsers: {
    readonly edges: ReadonlyArray<{
      readonly node: {
        readonly id: string;
        readonly " $fragmentSpreads": FragmentRefs<"MutationUpdaterFollowButton_user">;
      };
    }>;
  };
  readonly " $fragmentType": "MutationUpdaterSuggestedUsers_viewer";
};
export type MutationUpdaterSuggestedUsers_viewer$key = {
  readonly " $data"?: MutationUpdaterSuggestedUsers_viewer$data;
  readonly " $fragmentSpreads": FragmentRefs<"MutationUpdaterSuggestedUsers_viewer">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "MutationUpdaterSuggestedUsers_viewer",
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
                  "args": null,
                  "kind": "FragmentSpread",
                  "name": "MutationUpdaterFollowButton_user"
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
  "type": "Viewer",
  "abstractKey": null
};

(node as any).hash = "8177005c133622b89cdfb84e715cf04d";

export default node;
