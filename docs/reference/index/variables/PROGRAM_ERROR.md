# Variable: PROGRAM\_ERROR

> `const` **PROGRAM\_ERROR**: `object`

Defined in: [index.ts:6317](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6317)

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
