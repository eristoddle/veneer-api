# Variable: PROJECTS\_ERROR

> `const` **PROJECTS\_ERROR**: `object`

Defined in: [index.ts:9249](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L9249)

Error codes for `api.projects` and a project summary (Epic 94, 0.91.0).

## Type Declaration

### outside

> `readonly` **outside**: `"projects/outside"` = `'projects/outside'`

A path that leaves the project's folder (`..`, absolute) or that is not a readable kind of file.

### unknown

> `readonly` **unknown**: `"projects/unknown"` = `'projects/unknown'`

An id that is not in the writer's list.

### undeclared

> `readonly` **undeclared**: `"projects/undeclared"` = `'projects/undeclared'`

A summary id the manifest does not declare.

### badSummary

> `readonly` **badSummary**: `"projects/bad-summary"` = `'projects/bad-summary'`

A summary that is not the plain data `ProjectSummary` describes.

### tooMany

> `readonly` **tooMany**: `"projects/too-many"` = `'projects/too-many'`

The per-run cap on files read was reached.

### unreadable

> `readonly` **unreadable**: `"projects/unreadable"` = `'projects/unreadable'`

A file that cannot be read: too large, a kind the reader does not read, or gone.

### badValue

> `readonly` **badValue**: `"projects/bad-value"` = `'projects/bad-value'`

A value `update` or `search` does not accept.

### canceled

> `readonly` **canceled**: `"projects/canceled"` = `'projects/canceled'`

A `search` that its `signal` stopped (0.95.0).
