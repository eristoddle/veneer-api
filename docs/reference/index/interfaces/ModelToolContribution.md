# Interface: ModelToolContribution

Defined in: [index.ts:6748](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6748)

One `contributes.modelTools` entry (Story 27.2, AD-5). `id` is `<pluginId>:<name>`; `name` is
what the permission question shows ("Let the model use <plugin>: <name>?"); `description`
tells the model when to use it; `parameters` is a small JSON schema (an object with string and
number properties).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:6749](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6749)

***

### name

> **name**: `string`

Defined in: [index.ts:6750](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6750)

***

### description

> **description**: `string`

Defined in: [index.ts:6751](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6751)

***

### parameters

> **parameters**: `object`

Defined in: [index.ts:6752](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6752)

#### type

> **type**: `"object"`

#### properties

> **properties**: `Record`\<`string`, \{ `type`: `"string"` \| `"number"`; `description?`: `string`; \}\>

#### required?

> `optional` **required?**: `string`[]
