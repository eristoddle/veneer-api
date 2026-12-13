# Variable: PROJECT\_FOLDER\_ERROR

> `const` **PROJECT\_FOLDER\_ERROR**: `object`

Defined in: [index.ts:7640](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7640)

Error codes for `api.projectFolder` (Epic 122, 0.103.0).

## Type Declaration

### undeclared

> `readonly` **undeclared**: `"projectFolder/undeclared"` = `'projectFolder/undeclared'`

The manifest does not name a `projectFolder`.

### noProject

> `readonly` **noProject**: `"projectFolder/no-project"` = `'projectFolder/no-project'`

A loose file is open: the folder needs a project.

### invalid

> `readonly` **invalid**: `"projectFolder/invalid"` = `'projectFolder/invalid'`

A file that is not valid JSON on disk.

### badPath

> `readonly` **badPath**: `"projectFolder/bad-path"` = `'projectFolder/bad-path'`

A path that is not a relative `.json` or `.md` path inside the folder.

### tooLarge

> `readonly` **tooLarge**: `"projectFolder/too-large"` = `'projectFolder/too-large'`

A file or folder over its size limit.

### failed

> `readonly` **failed**: `"projectFolder/failed"` = `'projectFolder/failed'`

The folder could not be reached, read, or written.
