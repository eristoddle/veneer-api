# Interface: ModelToolContribution

Defined in: [index.ts:7414](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7414)

One `contributes.modelTools` entry (Story 27.2, AD-5). `id` is `<pluginId>:<name>`; `name` is
what the permission question shows ("Let the model use <plugin>: <name>?"); `description`
tells the model when to use it; `parameters` is a small JSON schema (an object with string and
number properties).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7415](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7415)

***

### name

> **name**: `string`

Defined in: [index.ts:7416](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7416)

***

### description

> **description**: `string`

Defined in: [index.ts:7417](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7417)

***

### parameters

> **parameters**: `object`

Defined in: [index.ts:7418](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7418)

#### type

> **type**: `"object"`

#### properties

> **properties**: `Record`\<`string`, \{ `type`: `"string"` \| `"number"`; `description?`: `string`; \}\>

#### required?

> `optional` **required?**: `string`[]
