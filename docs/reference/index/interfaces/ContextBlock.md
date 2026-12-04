# Interface: ContextBlock

Defined in: [index.ts:6641](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6641)

The text a provider adds to a call.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:6643](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6643)

One line, up to 40 characters: what the chip shows.

***

### text

> **text**: `string`

Defined in: [index.ts:6645](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6645)

The text added as a system message; cut at 12,000 characters.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:6647](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6647)

A tooltip line, such as where the text came from.
