# Interface: ProgramAvailability

Defined in: [index.ts:6103](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6103)

Whether a declared program is installed (see `ProgramsApi.available`). Added in 0.68.0.

## Properties

### found

> **found**: `boolean`

Defined in: [index.ts:6105](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6105)

True when the program was found on this Mac.

***

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:6107](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6107)

Where it was found.

***

### version?

> `optional` **version?**: `string`

Defined in: [index.ts:6109](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6109)

The first line of `<name> --version`, when it printed one.
