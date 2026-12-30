# Interface: SourceFolder

Defined in: [index.ts:7459](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7459)

A folder the writer granted a plugin. The plugin never sees its real path.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7461](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7461)

Opaque; pass it to the other `api.sources` calls.

***

### name

> **name**: `string`

Defined in: [index.ts:7463](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7463)

The folder's own name, e.g. `Notes vault`.

***

### markers

> **markers**: `string`[]

Defined in: [index.ts:7468](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7468)

The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.

***

### scope

> **scope**: `"project"` \| `"user"`

Defined in: [index.ts:7473](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7473)

`user` for a folder every project sees, `project` for one the open project lists in its own
`.veneer/sources.json`. Added in 0.108.0.

***

### allowed

> **allowed**: `boolean`

Defined in: [index.ts:7479](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7479)

False for a project folder this Mac has not allowed yet; `list`, `stat`, `read`, and `search`
reject `sources/not-allowed` on it until the writer allows it. Always true for `user`.
Added in 0.108.0.

***

### missing?

> `optional` **missing?**: `boolean`

Defined in: [index.ts:7481](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7481)

True for a project folder that is not on this Mac (moved or renamed). Added in 0.108.0.
