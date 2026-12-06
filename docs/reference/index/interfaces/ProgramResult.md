# Interface: ProgramResult

Defined in: [index.ts:6475](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6475)

What a program printed and how it ended. Added in 0.68.0.

## Properties

### code

> **code**: `number`

Defined in: [index.ts:6477](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6477)

The exit code (a non-zero code resolves; it does not reject).

***

### stdout

> **stdout**: `string`

Defined in: [index.ts:6479](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6479)

Standard output, as UTF-8 text.

***

### stderr

> **stderr**: `string`

Defined in: [index.ts:6481](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6481)

Standard error, as UTF-8 text.
