# Interface: HistoryCommit

Defined in: [index.ts:8381](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8381)

One save point in a project's history (Story 9.13).

## Extended by

- [`FakeHistoryCommit`](../../testing/interfaces/FakeHistoryCommit.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:8383](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8383)

The full commit ID (40 hex characters).

***

### message

> **message**: `string`

Defined in: [index.ts:8385](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8385)

The message's first line.

***

### body

> **body**: `string`

Defined in: [index.ts:8387](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8387)

The rest of the message after the first line and the blank line after it, or `''`.

***

### author

> **author**: `object`

Defined in: [index.ts:8388](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8388)

#### name

> **name**: `string`

#### email

> **email**: `string`

***

### date

> **date**: `string`

Defined in: [index.ts:8390](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8390)

When it was made, as an ISO 8601 string.

***

### parents

> **parents**: `string`[]

Defined in: [index.ts:8392](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8392)

The commits it follows: none for the first, two for a merge.
