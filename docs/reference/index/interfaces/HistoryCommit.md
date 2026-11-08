# Interface: HistoryCommit

Defined in: [index.ts:4954](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4954)

One save point in a project's history (Story 9.13).

## Extended by

- [`FakeHistoryCommit`](../../testing/interfaces/FakeHistoryCommit.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:4956](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4956)

The full commit ID (40 hex characters).

***

### message

> **message**: `string`

Defined in: [index.ts:4958](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4958)

The message's first line.

***

### body

> **body**: `string`

Defined in: [index.ts:4960](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4960)

The rest of the message after the first line and the blank line after it, or `''`.

***

### author

> **author**: `object`

Defined in: [index.ts:4961](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4961)

#### name

> **name**: `string`

#### email

> **email**: `string`

***

### date

> **date**: `string`

Defined in: [index.ts:4963](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4963)

When it was made, as an ISO 8601 string.

***

### parents

> **parents**: `string`[]

Defined in: [index.ts:4965](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4965)

The commits it follows: none for the first, two for a merge.
