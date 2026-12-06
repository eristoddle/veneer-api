# Interface: ModelToolContribution

Defined in: [index.ts:6959](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6959)

One `contributes.modelTools` entry (Story 27.2, AD-5). `id` is `<pluginId>:<name>`; `name` is
what the permission question shows ("Let the model use <plugin>: <name>?"); `description`
tells the model when to use it; `parameters` is a small JSON schema (an object with string and
number properties).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:6960](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6960)

***

### name

> **name**: `string`

Defined in: [index.ts:6961](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6961)

***

### description

> **description**: `string`

Defined in: [index.ts:6962](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6962)

***

### parameters

> **parameters**: `object`

Defined in: [index.ts:6963](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6963)

#### type

> **type**: `"object"`

#### properties

> **properties**: `Record`\<`string`, \{ `type`: `"string"` \| `"number"`; `description?`: `string`; \}\>

#### required?

> `optional` **required?**: `string`[]
