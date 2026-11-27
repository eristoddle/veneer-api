# Interface: HistoryCommit

Defined in: index.ts:7838

One save point in a project's history (Story 9.13).

## Extended by

- [`FakeHistoryCommit`](../../testing/interfaces/FakeHistoryCommit.md)

## Properties

### id

> **id**: `string`

Defined in: index.ts:7840

The full commit ID (40 hex characters).

***

### message

> **message**: `string`

Defined in: index.ts:7842

The message's first line.

***

### body

> **body**: `string`

Defined in: index.ts:7844

The rest of the message after the first line and the blank line after it, or `''`.

***

### author

> **author**: `object`

Defined in: index.ts:7845

#### name

> **name**: `string`

#### email

> **email**: `string`

***

### date

> **date**: `string`

Defined in: index.ts:7847

When it was made, as an ISO 8601 string.

***

### parents

> **parents**: `string`[]

Defined in: index.ts:7849

The commits it follows: none for the first, two for a merge.
