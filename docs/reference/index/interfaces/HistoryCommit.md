# Interface: HistoryCommit

Defined in: [index.ts:8820](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8820)

One save point in a project's history (Story 9.13).

## Extended by

- [`FakeHistoryCommit`](../../testing/interfaces/FakeHistoryCommit.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:8822](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8822)

The full commit ID (40 hex characters).

***

### message

> **message**: `string`

Defined in: [index.ts:8824](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8824)

The message's first line.

***

### body

> **body**: `string`

Defined in: [index.ts:8826](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8826)

The rest of the message after the first line and the blank line after it, or `''`.

***

### author

> **author**: `object`

Defined in: [index.ts:8827](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8827)

#### name

> **name**: `string`

#### email

> **email**: `string`

***

### date

> **date**: `string`

Defined in: [index.ts:8829](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8829)

When it was made, as an ISO 8601 string.

***

### parents

> **parents**: `string`[]

Defined in: [index.ts:8831](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8831)

The commits it follows: none for the first, two for a merge.
