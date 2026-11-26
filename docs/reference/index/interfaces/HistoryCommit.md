# Interface: HistoryCommit

Defined in: [index.ts:7570](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7570)

One save point in a project's history (Story 9.13).

## Extended by

- [`FakeHistoryCommit`](../../testing/interfaces/FakeHistoryCommit.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7572](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7572)

The full commit ID (40 hex characters).

***

### message

> **message**: `string`

Defined in: [index.ts:7574](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7574)

The message's first line.

***

### body

> **body**: `string`

Defined in: [index.ts:7576](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7576)

The rest of the message after the first line and the blank line after it, or `''`.

***

### author

> **author**: `object`

Defined in: [index.ts:7577](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7577)

#### name

> **name**: `string`

#### email

> **email**: `string`

***

### date

> **date**: `string`

Defined in: [index.ts:7579](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7579)

When it was made, as an ISO 8601 string.

***

### parents

> **parents**: `string`[]

Defined in: [index.ts:7581](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7581)

The commits it follows: none for the first, two for a merge.
