# Interface: ContextFilesRequest

Defined in: [index.ts:6866](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6866)

What `api.context.files` takes.

## Properties

### path

> **path**: `string`

Defined in: [index.ts:6868](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6868)

The open document's project-relative path.

***

### scope?

> `optional` **scope?**: `"project"` \| `"path"`

Defined in: [index.ts:6870](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6870)

`'path'` (default): the document's folder up to the root. `'project'`: every folder (at most 50 files).

***

### names?

> `optional` **names?**: `string`[]

Defined in: [index.ts:6872](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6872)

Read only these of the declared names (a smaller read, such as just the voice files, not its samples).
