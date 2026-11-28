# Variable: PROGRAM\_ERROR

> `const` **PROGRAM\_ERROR**: `object`

Defined in: [index.ts:6391](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6391)

Error codes `api.programs` rejects with (Epic 51). Added in 0.68.0.

## Type Declaration

### notFound

> `readonly` **notFound**: `"program/not-found"` = `'program/not-found'`

The program is not installed on this Mac.

### timedOut

> `readonly` **timedOut**: `"program/timed-out"` = `'program/timed-out'`

It ran longer than `timeoutMs` and was stopped.

### tooLarge

> `readonly` **tooLarge**: `"program/too-large"` = `'program/too-large'`

Its output was over 8 MiB.

### outOfScope

> `readonly` **outOfScope**: `"program/out-of-scope"` = `'program/out-of-scope'`

`cwd` is outside the project folder.

### failed

> `readonly` **failed**: `"program/failed"` = `'program/failed'`

It could not be started, or the call was aborted.

### noProject

> `readonly` **noProject**: `"program/no-project"` = `'program/no-project'`

There is no project folder open to run it in.
