/**
 * @generated SignedSource<<8629b9663ddb5e98f4d6d7e2ec8cee8e>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { Result } from "relay-runtime";
export type RequiredDirectiveAppQuery$variables = Record<PropertyKey, never>;
export type RequiredDirectiveAppQuery$data = {
  readonly missing: Result<{
    readonly title: string;
  } | null | undefined, unknown>;
  readonly strict: Result<{
    readonly story: {
      readonly title: string;
    };
  }, unknown>;
  readonly topStory: {
    readonly poster: {
      readonly name: string;
    };
    readonly summary: string;
    readonly title: string;
  } | null | undefined;
};
export type RequiredDirectiveAppQuery = {
  response: RequiredDirectiveAppQuery$data;
  variables: RequiredDirectiveAppQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "title",
  "storageKey": null
},
v1 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "summary",
  "storageKey": null
},
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "name",
  "storageKey": null
},
v3 = [
  {
    "kind": "Literal",
    "name": "id",
    "value": "missing"
  }
],
v4 = [
  (v0/*:: as any*/)
],
v5 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v6 = [
  (v0/*:: as any*/),
  (v5/*:: as any*/)
];
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "RequiredDirectiveAppQuery",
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
            "kind": "RequiredField",
            "field": (v1/*:: as any*/),
            "action": "LOG"
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "User",
            "kind": "LinkedField",
            "name": "poster",
            "plural": false,
            "selections": [
              (v2/*:: as any*/)
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      },
      {
        "kind": "CatchField",
        "field": {
          "alias": "missing",
          "args": (v3/*:: as any*/),
          "concreteType": "Story",
          "kind": "LinkedField",
          "name": "story",
          "plural": false,
          "selections": (v4/*:: as any*/),
          "storageKey": "story(id:\"missing\")"
        },
        "to": "RESULT"
      },
      {
        "kind": "CatchField",
        "field": {
          "fragment": {
            "kind": "InlineFragment",
            "selections": [
              {
                "kind": "RequiredField",
                "field": {
                  "alias": null,
                  "args": (v3/*:: as any*/),
                  "concreteType": "Story",
                  "kind": "LinkedField",
                  "name": "story",
                  "plural": false,
                  "selections": (v4/*:: as any*/),
                  "storageKey": "story(id:\"missing\")"
                },
                "action": "THROW"
              }
            ],
            "type": null,
            "abstractKey": null
          },
          "kind": "AliasedInlineFragmentSpread",
          "name": "strict"
        },
        "to": "RESULT"
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "RequiredDirectiveAppQuery",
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
          (v1/*:: as any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "User",
            "kind": "LinkedField",
            "name": "poster",
            "plural": false,
            "selections": [
              (v2/*:: as any*/),
              (v5/*:: as any*/)
            ],
            "storageKey": null
          },
          (v5/*:: as any*/)
        ],
        "storageKey": null
      },
      {
        "alias": "missing",
        "args": (v3/*:: as any*/),
        "concreteType": "Story",
        "kind": "LinkedField",
        "name": "story",
        "plural": false,
        "selections": (v6/*:: as any*/),
        "storageKey": "story(id:\"missing\")"
      },
      {
        "alias": null,
        "args": (v3/*:: as any*/),
        "concreteType": "Story",
        "kind": "LinkedField",
        "name": "story",
        "plural": false,
        "selections": (v6/*:: as any*/),
        "storageKey": "story(id:\"missing\")"
      }
    ]
  },
  "params": {
    "cacheID": "545c634c99634c589fe6ff87c9c34ba5",
    "id": null,
    "metadata": {},
    "name": "RequiredDirectiveAppQuery",
    "operationKind": "query",
    "text": "query RequiredDirectiveAppQuery {\n  topStory {\n    title\n    summary\n    poster {\n      name\n      id\n    }\n    id\n  }\n  missing: story(id: \"missing\") {\n    title\n    id\n  }\n  story(id: \"missing\") {\n    title\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "32dd3cc2873ed2be61deb4bf5ab92d97";

export default node;
