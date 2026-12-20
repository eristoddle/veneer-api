# Variable: SOURCES\_ERROR

> `const` **SOURCES\_ERROR**: `object`

Defined in: [index.ts:7265](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7265)

Error codes for `api.sources` (Story 27.1).

## Type Declaration

### undeclared

> `readonly` **undeclared**: `"sources/undeclared"` = `'sources/undeclared'`

The manifest does not say `needs: ["sourceFolders"]`.

### unknownFolder

> `readonly` **unknownFolder**: `"sources/unknown-folder"` = `'sources/unknown-folder'`

A folder ID this plugin was not granted.

### outOfScope

> `readonly` **outOfScope**: `"sources/out-of-scope"` = `'sources/out-of-scope'`

A path that is absolute, has `..`, or leaves the granted folder.

### notFound

> `readonly` **notFound**: `"sources/not-found"` = `'sources/not-found'`

The file or folder is not there.

### unreadable

> `readonly` **unreadable**: `"sources/unreadable"` = `'sources/unreadable'`

The file is not markdown or plain text, or is over the size cap.

### notAllowed

> `readonly` **notAllowed**: `"sources/not-allowed"` = `'sources/not-allowed'`

A project folder this Mac has not allowed yet, or `scope: 'project'` with no project open (0.108.0).

### noProject

> `readonly` **noProject**: `"sources/no-project"` = `'sources/no-project'`

`scope: 'project'` asked while no project is open (0.108.0).
