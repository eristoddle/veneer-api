# Interface: ContextFilesRequest

Defined in: [index.ts:6498](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6498)

What `api.context.files` takes.

## Properties

### path

> **path**: `string`

Defined in: [index.ts:6500](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6500)

The open document's project-relative path.

***

### scope?

> `optional` **scope?**: `"project"` \| `"path"`

Defined in: [index.ts:6502](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6502)

`'path'` (default): the document's folder up to the root. `'project'`: every folder (at most 50 files).

***

### names?

> `optional` **names?**: `string`[]

Defined in: [index.ts:6504](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6504)

Read only these of the declared names (a smaller read, such as just the voice files, not its samples).
