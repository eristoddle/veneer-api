# Interface: HistoryLogOptions

Defined in: [index.ts:7664](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7664)

What `api.history.log` lists (Story 9.13).

## Properties

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:7666](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7666)

Only commits that changed this file (an API path).

***

### branch?

> `optional` **branch?**: `string`

Defined in: [index.ts:7668](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7668)

Read this branch instead of the current one.

***

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:7670](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7670)

At most this many, newest first; default 100, at most `MAX_HISTORY_LOG`.
