/**
 * @generated SignedSource<<371c80fe7a79f5500505adcda745c18d>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type FragmentsBasicStory_story$data = {
  readonly poster: {
    readonly " $fragmentSpreads": FragmentRefs<"FragmentsBasicPosterByline_user">;
  };
  readonly summary: string | null | undefined;
  readonly title: string;
  readonly " $fragmentType": "FragmentsBasicStory_story";
};
export type FragmentsBasicStory_story$key = {
  readonly " $data"?: FragmentsBasicStory_story$data;
  readonly " $fragmentSpreads": FragmentRefs<"FragmentsBasicStory_story">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "FragmentsBasicStory_story",
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "title",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "summary",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "concreteType": "User",
      "kind": "LinkedField",
      "name": "poster",
      "plural": false,
      "selections": [
        {
          "args": null,
          "kind": "FragmentSpread",
          "name": "FragmentsBasicPosterByline_user"
        }
      ],
      "storageKey": null
    }
  ],
  "type": "Story",
  "abstractKey": null
};

(node as any).hash = "f7c9d22b096a6d0db06d61213443c70b";

export default node;
