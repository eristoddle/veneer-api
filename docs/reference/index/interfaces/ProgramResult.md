# Interface: ProgramResult

Defined in: [index.ts:6363](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6363)

What a program printed and how it ended. Added in 0.68.0.

## Properties

### code

> **code**: `number`

Defined in: [index.ts:6365](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6365)

The exit code (a non-zero code resolves; it does not reject).

***

### stdout

> **stdout**: `string`

Defined in: [index.ts:6367](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6367)

Standard output, as UTF-8 text.

***

### stderr

> **stderr**: `string`

Defined in: [index.ts:6369](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L6369)

Standard error, as UTF-8 text.
