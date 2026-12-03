# Interface: ProgramResult

Defined in: [index.ts:6338](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6338)

What a program printed and how it ended. Added in 0.68.0.

## Properties

### code

> **code**: `number`

Defined in: [index.ts:6340](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6340)

The exit code (a non-zero code resolves; it does not reject).

***

### stdout

> **stdout**: `string`

Defined in: [index.ts:6342](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6342)

Standard output, as UTF-8 text.

***

### stderr

> **stderr**: `string`

Defined in: [index.ts:6344](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L6344)

Standard error, as UTF-8 text.
