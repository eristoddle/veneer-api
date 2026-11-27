# Interface: ModelToolContribution

Defined in: index.ts:6719

One `contributes.modelTools` entry (Story 27.2, AD-5). `id` is `<pluginId>:<name>`; `name` is
what the permission question shows ("Let the model use <plugin>: <name>?"); `description`
tells the model when to use it; `parameters` is a small JSON schema (an object with string and
number properties).

## Properties

### id

> **id**: `string`

Defined in: index.ts:6720

***

### name

> **name**: `string`

Defined in: index.ts:6721

***

### description

> **description**: `string`

Defined in: index.ts:6722

***

### parameters

> **parameters**: `object`

Defined in: index.ts:6723

#### type

> **type**: `"object"`

#### properties

> **properties**: `Record`\<`string`, \{ `type`: `"string"` \| `"number"`; `description?`: `string`; \}\>

#### required?

> `optional` **required?**: `string`[]
