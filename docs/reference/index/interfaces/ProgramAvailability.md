# Interface: ProgramAvailability

Defined in: [index.ts:6403](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6403)

Whether a declared program is installed (see `ProgramsApi.available`). Added in 0.68.0.

## Properties

### found

> **found**: `boolean`

Defined in: [index.ts:6405](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6405)

True when the program was found on this Mac.

***

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:6407](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6407)

Where it was found.

***

### version?

> `optional` **version?**: `string`

Defined in: [index.ts:6409](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6409)

The first line of `<name> --version`, when it printed one.
