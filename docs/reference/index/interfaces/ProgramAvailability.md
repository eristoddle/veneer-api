# Interface: ProgramAvailability

Defined in: [index.ts:6304](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6304)

Whether a declared program is installed (see `ProgramsApi.available`). Added in 0.68.0.

## Properties

### found

> **found**: `boolean`

Defined in: [index.ts:6306](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6306)

True when the program was found on this Mac.

***

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:6308](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6308)

Where it was found.

***

### version?

> `optional` **version?**: `string`

Defined in: [index.ts:6310](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6310)

The first line of `<name> --version`, when it printed one.
