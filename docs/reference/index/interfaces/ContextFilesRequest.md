# Interface: ContextFilesRequest

Defined in: index.ts:6645

What `api.context.files` takes.

## Properties

### path

> **path**: `string`

Defined in: index.ts:6647

The open document's project-relative path.

***

### scope?

> `optional` **scope?**: `"project"` \| `"path"`

Defined in: index.ts:6649

`'path'` (default): the document's folder up to the root. `'project'`: every folder (at most 50 files).

***

### names?

> `optional` **names?**: `string`[]

Defined in: index.ts:6651

Read only these of the declared names (a smaller read, such as just the voice files, not its samples).
