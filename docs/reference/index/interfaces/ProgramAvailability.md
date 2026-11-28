# Interface: ProgramAvailability

Defined in: [index.ts:6268](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6268)

Whether a declared program is installed (see `ProgramsApi.available`). Added in 0.68.0.

## Properties

### found

> **found**: `boolean`

Defined in: [index.ts:6270](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6270)

True when the program was found on this Mac.

***

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:6272](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6272)

Where it was found.

***

### version?

> `optional` **version?**: `string`

Defined in: [index.ts:6274](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6274)

The first line of `<name> --version`, when it printed one.
