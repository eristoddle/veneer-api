# Interface: SourceFolder

Defined in: [index.ts:7138](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7138)

A folder the writer granted a plugin. The plugin never sees its real path.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7140](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7140)

Opaque; pass it to the other `api.sources` calls.

***

### name

> **name**: `string`

Defined in: [index.ts:7142](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7142)

The folder's own name, e.g. `Notes vault`.

***

### markers

> **markers**: `string`[]

Defined in: [index.ts:7147](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7147)

The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.

***

### scope

> **scope**: `"project"` \| `"user"`

Defined in: [index.ts:7152](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7152)

`user` for a folder every project sees, `project` for one the open project lists in its own
`.veneer/sources.json`. Added in 0.108.0.

***

### allowed

> **allowed**: `boolean`

Defined in: [index.ts:7158](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7158)

False for a project folder this Mac has not allowed yet; `list`, `stat`, `read`, and `search`
reject `sources/not-allowed` on it until the writer allows it. Always true for `user`.
Added in 0.108.0.

***

### missing?

> `optional` **missing?**: `boolean`

Defined in: [index.ts:7160](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7160)

True for a project folder that is not on this Mac (moved or renamed). Added in 0.108.0.
