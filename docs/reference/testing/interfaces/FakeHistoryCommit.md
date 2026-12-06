# Interface: FakeHistoryCommit

Defined in: [testing.ts:432](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L432)

One fake save point: the commit plus every file's text at that point, by API path.

## Extends

- [`HistoryCommit`](../../index/interfaces/HistoryCommit.md)

## Properties

### id

> **id**: `string`

Defined in: [index.ts:8334](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8334)

The full commit ID (40 hex characters).

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`id`](../../index/interfaces/HistoryCommit.md#id)

***

### message

> **message**: `string`

Defined in: [index.ts:8336](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8336)

The message's first line.

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`message`](../../index/interfaces/HistoryCommit.md#message)

***

### body

> **body**: `string`

Defined in: [index.ts:8338](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8338)

The rest of the message after the first line and the blank line after it, or `''`.

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`body`](../../index/interfaces/HistoryCommit.md#body)

***

### author

> **author**: `object`

Defined in: [index.ts:8339](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8339)

#### name

> **name**: `string`

#### email

> **email**: `string`

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`author`](../../index/interfaces/HistoryCommit.md#author)

***

### date

> **date**: `string`

Defined in: [index.ts:8341](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8341)

When it was made, as an ISO 8601 string.

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`date`](../../index/interfaces/HistoryCommit.md#date)

***

### parents

> **parents**: `string`[]

Defined in: [index.ts:8343](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8343)

The commits it follows: none for the first, two for a merge.

#### Inherited from

[`HistoryCommit`](../../index/interfaces/HistoryCommit.md).[`parents`](../../index/interfaces/HistoryCommit.md#parents)

***

### files

> **files**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:433](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L433)
