# Interface: SourceFolder

Defined in: [index.ts:7315](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7315)

A folder the writer granted a plugin. The plugin never sees its real path.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7317](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7317)

Opaque; pass it to the other `api.sources` calls.

***

### name

> **name**: `string`

Defined in: [index.ts:7319](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7319)

The folder's own name, e.g. `Notes vault`.

***

### markers

> **markers**: `string`[]

Defined in: [index.ts:7324](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7324)

The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.

***

### scope

> **scope**: `"project"` \| `"user"`

Defined in: [index.ts:7329](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7329)

`user` for a folder every project sees, `project` for one the open project lists in its own
`.veneer/sources.json`. Added in 0.108.0.

***

### allowed

> **allowed**: `boolean`

Defined in: [index.ts:7335](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7335)

False for a project folder this Mac has not allowed yet; `list`, `stat`, `read`, and `search`
reject `sources/not-allowed` on it until the writer allows it. Always true for `user`.
Added in 0.108.0.

***

### missing?

> `optional` **missing?**: `boolean`

Defined in: [index.ts:7337](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7337)

True for a project folder that is not on this Mac (moved or renamed). Added in 0.108.0.
