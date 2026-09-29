/**
 * @generated SignedSource<<a926a5b851c6769df9f7e77a57f3a078>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type VariablesBasicSearchResultsQuery$variables = {
  text: string;
};
export type VariablesBasicSearchResultsQuery$data = {
  readonly search: ReadonlyArray<{
    readonly id: string;
    readonly name: string;
    readonly username: string;
  }>;
};
export type VariablesBasicSearchResultsQuery = {
  response: VariablesBasicSearchResultsQuery$data;
  variables: VariablesBasicSearchResultsQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "text"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "text",
        "variableName": "text"
      }
    ],
    "concreteType": "User",
    "kind": "LinkedField",
    "name": "search",
    "plural": true,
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
        "name": "username",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*:: as any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "VariablesBasicSearchResultsQuery",
    "selections": (v1/*:: as any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*:: as any*/),
    "kind": "Operation",
    "name": "VariablesBasicSearchResultsQuery",
    "selections": (v1/*:: as any*/)
  },
  "params": {
    "cacheID": "feb2cfa11b1fcb616725c9ddd5a5112a",
    "id": null,
    "metadata": {},
    "name": "VariablesBasicSearchResultsQuery",
    "operationKind": "query",
    "text": "query VariablesBasicSearchResultsQuery(\n  $text: String!\n) {\n  search(text: $text) {\n    id\n    name\n    username\n  }\n}\n"
  }
};
})();

(node as any).hash = "d49282637da5d1e94dd182f29508dc34";

export default node;
