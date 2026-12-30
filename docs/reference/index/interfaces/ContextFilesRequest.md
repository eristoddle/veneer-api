# Interface: ContextFilesRequest

Defined in: [index.ts:7215](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7215)

What `api.context.files` takes.

## Properties

### path

> **path**: `string`

Defined in: [index.ts:7217](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7217)

The open document's project-relative path.

***

### scope?

> `optional` **scope?**: `"project"` \| `"path"`

Defined in: [index.ts:7219](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7219)

`'path'` (default): the document's folder up to the root. `'project'`: every folder (at most 50 files).

***

### names?

> `optional` **names?**: `string`[]

Defined in: [index.ts:7221](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L7221)

Read only these of the declared names (a smaller read, such as just the voice files, not its samples).
