# Interface: ProgramResult

Defined in: [index.ts:6449](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6449)

What a program printed and how it ended. Added in 0.68.0.

## Properties

### code

> **code**: `number`

Defined in: [index.ts:6451](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6451)

The exit code (a non-zero code resolves; it does not reject).

***

### stdout

> **stdout**: `string`

Defined in: [index.ts:6453](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6453)

Standard output, as UTF-8 text.

***

### stderr

> **stderr**: `string`

Defined in: [index.ts:6455](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6455)

Standard error, as UTF-8 text.
