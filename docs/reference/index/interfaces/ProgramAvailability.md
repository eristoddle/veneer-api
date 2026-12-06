# Interface: ProgramAvailability

Defined in: [index.ts:6438](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6438)

Whether a declared program is installed (see `ProgramsApi.available`). Added in 0.68.0.

## Properties

### found

> **found**: `boolean`

Defined in: [index.ts:6440](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6440)

True when the program was found on this Mac.

***

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:6442](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6442)

Where it was found.

***

### version?

> `optional` **version?**: `string`

Defined in: [index.ts:6444](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6444)

The first line of `<name> --version`, when it printed one.
