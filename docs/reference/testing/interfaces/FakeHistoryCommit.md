# Interface: FakeHistoryCommit

Defined in: [testing.ts:432](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/testing.ts#L432)

One fake save point: the commit plus every file's text at that point, by API path.

## Extends

- [`HistoryCommit`](../../index/interfaces/HistoryCommit.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:8392](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8392)

The full commit ID (40 hex characters).

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`id`](../../index/interfaces/HistoryCommit.md#id)

***

### message

> **message**: `string`

Defined in: [index.ts:8394](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8394)

The message's first line.

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`message`](../../index/interfaces/HistoryCommit.md#message)

***

### body

> **body**: `string`

Defined in: [index.ts:8396](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8396)

The rest of the message after the first line and the blank line after it, or `''`.

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`body`](../../index/interfaces/HistoryCommit.md#body)

***

### author

> **author**: `object`

Defined in: [index.ts:8397](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8397)

#### name

> **name**: `string`

#### email

> **email**: `string`

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`author`](../../index/interfaces/HistoryCommit.md#author)

***

### date

> **date**: `string`

Defined in: [index.ts:8399](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8399)

When it was made, as an ISO 8601 string.

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`date`](../../index/interfaces/HistoryCommit.md#date)

***

### parents

> **parents**: `string`[]

Defined in: [index.ts:8401](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8401)

The commits it follows: none for the first, two for a merge.

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`parents`](../../index/interfaces/HistoryCommit.md#parents)

***

### files

> **files**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:433](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/testing.ts#L433)
