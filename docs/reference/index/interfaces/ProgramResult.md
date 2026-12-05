# Interface: ProgramResult

Defined in: [index.ts:6403](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L6403)

What a program printed and how it ended. Added in 0.68.0.

## Properties

### code

> **code**: `number`

Defined in: [index.ts:6405](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L6405)

The exit code (a non-zero code resolves; it does not reject).

***

### stdout

> **stdout**: `string`

Defined in: [index.ts:6407](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L6407)

Standard output, as UTF-8 text.

***

### stderr

> **stderr**: `string`

Defined in: [index.ts:6409](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L6409)

Standard error, as UTF-8 text.
