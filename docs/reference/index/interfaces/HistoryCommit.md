# Interface: HistoryCommit

Defined in: [index.ts:7867](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7867)

One save point in a project's history (Story 9.13).

## Extended by

- [`FakeHistoryCommit`](../../testing/interfaces/FakeHistoryCommit.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7869](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7869)

The full commit ID (40 hex characters).

***

### message

> **message**: `string`

Defined in: [index.ts:7871](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7871)

The message's first line.

***

### body

> **body**: `string`

Defined in: [index.ts:7873](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7873)

The rest of the message after the first line and the blank line after it, or `''`.

***

### author

> **author**: `object`

Defined in: [index.ts:7874](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7874)

#### name

> **name**: `string`

#### email

> **email**: `string`

***

### date

> **date**: `string`

Defined in: [index.ts:7876](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7876)

When it was made, as an ISO 8601 string.

***

### parents

> **parents**: `string`[]

Defined in: [index.ts:7878](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7878)

The commits it follows: none for the first, two for a merge.
