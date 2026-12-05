# Variable: REPORTS\_ERROR

> `const` **REPORTS\_ERROR**: `object`

Defined in: [index.ts:7302](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7302)

Error codes for `api.reports` (Epic 104, 0.94.0).

## Type Declaration

### undeclared

> `readonly` **undeclared**: `"reports/undeclared"` = `'reports/undeclared'`

The manifest does not say `needs: ["reports"]`.

### noProject

> `readonly` **noProject**: `"reports/no-project"` = `'reports/no-project'`

A loose file is open: saved reports need a project folder.

### tooBig

> `readonly` **tooBig**: `"reports/too-big"` = `'reports/too-big'`

A report over 2 MB serialized.

### invalid

> `readonly` **invalid**: `"reports/invalid"` = `'reports/invalid'`

A report that is not `{ title, data }` of plain JSON, or a document path or count that is not allowed.

### notFound

> `readonly` **notFound**: `"reports/not-found"` = `'reports/not-found'`

No saved report has that id.

### failed

> `readonly` **failed**: `"reports/failed"` = `'reports/failed'`

The reports folder could not be reached, read, or written.
