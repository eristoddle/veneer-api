# Interface: ContextFilesRequest

Defined in: [index.ts:6936](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6936)

What `api.context.files` takes.

## Properties

### path

> **path**: `string`

Defined in: [index.ts:6938](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6938)

The open document's project-relative path.

***

### scope?

> `optional` **scope?**: `"project"` \| `"path"`

Defined in: [index.ts:6940](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6940)

`'path'` (default): the document's folder up to the root. `'project'`: every folder (at most 50 files).

***

### names?

> `optional` **names?**: `string`[]

Defined in: [index.ts:6942](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6942)

Read only these of the declared names (a smaller read, such as just the voice files, not its samples).
