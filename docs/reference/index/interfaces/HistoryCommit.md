# Interface: HistoryCommit

Defined in: [index.ts:7740](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7740)

One save point in a project's history (Story 9.13).

## Extended by

- [`FakeHistoryCommit`](../../testing/interfaces/FakeHistoryCommit.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7742](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7742)

The full commit ID (40 hex characters).

***

### message

> **message**: `string`

Defined in: [index.ts:7744](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7744)

The message's first line.

***

### body

> **body**: `string`

Defined in: [index.ts:7746](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7746)

The rest of the message after the first line and the blank line after it, or `''`.

***

### author

> **author**: `object`

Defined in: [index.ts:7747](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7747)

#### name

> **name**: `string`

#### email

> **email**: `string`

***

### date

> **date**: `string`

Defined in: [index.ts:7749](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7749)

When it was made, as an ISO 8601 string.

***

### parents

> **parents**: `string`[]

Defined in: [index.ts:7751](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7751)

The commits it follows: none for the first, two for a merge.
