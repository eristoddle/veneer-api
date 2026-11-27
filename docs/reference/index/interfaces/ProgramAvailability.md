# Interface: ProgramAvailability

Defined in: index.ts:6250

Whether a declared program is installed (see `ProgramsApi.available`). Added in 0.68.0.

## Properties

### found

> **found**: `boolean`

Defined in: index.ts:6252

True when the program was found on this Mac.

***

### path?

> `optional` **path?**: `string`

Defined in: index.ts:6254

Where it was found.

***

### version?

> `optional` **version?**: `string`

Defined in: index.ts:6256

The first line of `<name> --version`, when it printed one.
