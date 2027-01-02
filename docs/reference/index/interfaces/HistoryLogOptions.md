# Interface: HistoryLogOptions

Defined in: [index.ts:8842](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L8842)

What `api.history.log` lists (Story 9.13).

## Properties

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:8844](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L8844)

Only commits that changed this file (an API path).

***

### branch?

> `optional` **branch?**: `string`

Defined in: [index.ts:8846](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L8846)

Read this branch instead of the current one.

***

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:8848](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L8848)

At most this many, newest first; default 100, at most `MAX_HISTORY_LOG`.
