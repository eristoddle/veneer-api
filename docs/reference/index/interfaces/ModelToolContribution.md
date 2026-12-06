# Interface: ModelToolContribution

Defined in: [index.ts:6946](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6946)

One `contributes.modelTools` entry (Story 27.2, AD-5). `id` is `<pluginId>:<name>`; `name` is
what the permission question shows ("Let the model use <plugin>: <name>?"); `description`
tells the model when to use it; `parameters` is a small JSON schema (an object with string and
number properties).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:6947](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6947)

***

### name

> **name**: `string`

Defined in: [index.ts:6948](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6948)

***

### description

> **description**: `string`

Defined in: [index.ts:6949](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6949)

***

### parameters

> **parameters**: `object`

Defined in: [index.ts:6950](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6950)

#### type

> **type**: `"object"`

#### properties

> **properties**: `Record`\<`string`, \{ `type`: `"string"` \| `"number"`; `description?`: `string`; \}\>

#### required?

> `optional` **required?**: `string`[]
