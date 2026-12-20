# Interface: ProgramAvailability

Defined in: [index.ts:6537](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6537)

Whether a declared program is installed (see `ProgramsApi.available`). Added in 0.68.0.

## Properties

### found

> **found**: `boolean`

Defined in: [index.ts:6539](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6539)

True when the program was found on this Mac.

***

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:6541](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6541)

Where it was found.

***

### version?

> `optional` **version?**: `string`

Defined in: [index.ts:6543](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6543)

The first line of `<name> --version`, when it printed one.
