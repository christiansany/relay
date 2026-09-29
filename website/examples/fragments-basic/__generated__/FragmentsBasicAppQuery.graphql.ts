/**
 * @generated SignedSource<<b28f2292e6ae3e3ad0845dec2c74aba5>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type FragmentsBasicAppQuery$variables = Record<PropertyKey, never>;
export type FragmentsBasicAppQuery$data = {
  readonly topStory: {
    readonly " $fragmentSpreads": FragmentRefs<"FragmentsBasicStory_story">;
  } | null | undefined;
};
export type FragmentsBasicAppQuery = {
  response: FragmentsBasicAppQuery$data;
  variables: FragmentsBasicAppQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "FragmentsBasicAppQuery",
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "Story",
        "kind": "LinkedField",
        "name": "topStory",
        "plural": false,
        "selections": [
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "FragmentsBasicStory_story"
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
    "name": "FragmentsBasicAppQuery",
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "Story",
        "kind": "LinkedField",
        "name": "topStory",
        "plural": false,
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
              },
              (v0/*:: as any*/)
            ],
            "storageKey": null
          },
          (v0/*:: as any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "6efc261cd640e05d38bb78f57b78c474",
    "id": null,
    "metadata": {},
    "name": "FragmentsBasicAppQuery",
    "operationKind": "query",
    "text": "query FragmentsBasicAppQuery {\n  topStory {\n    ...FragmentsBasicStory_story\n    id\n  }\n}\n\nfragment FragmentsBasicPosterByline_user on User {\n  name\n  profilePicture {\n    uri\n  }\n}\n\nfragment FragmentsBasicStory_story on Story {\n  title\n  summary\n  poster {\n    ...FragmentsBasicPosterByline_user\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "b17309eadfc6ba760d795f96f99fe97f";

export default node;
