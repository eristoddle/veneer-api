# Interface: ContextFilesRequest

Defined in: [index.ts:6698](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6698)

What `api.context.files` takes.

## Properties

### path

> **path**: `string`

Defined in: [index.ts:6700](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6700)

The open document's project-relative path.

***

### scope?

> `optional` **scope?**: `"project"` \| `"path"`

Defined in: [index.ts:6702](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6702)

`'path'` (default): the document's folder up to the root. `'project'`: every folder (at most 50 files).

***

### names?

> `optional` **names?**: `string`[]

Defined in: [index.ts:6704](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6704)

Read only these of the declared names (a smaller read, such as just the voice files, not its samples).
