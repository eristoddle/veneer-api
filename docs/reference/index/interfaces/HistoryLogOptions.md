# Interface: HistoryLogOptions

Defined in: [index.ts:8698](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L8698)

What `api.history.log` lists (Story 9.13).

## Properties

### path?

> `optional` **path?**: `string`

Defined in: [index.ts:8700](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L8700)

Only commits that changed this file (an API path).

***

### branch?

> `optional` **branch?**: `string`

Defined in: [index.ts:8702](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L8702)

Read this branch instead of the current one.

***

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:8704](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L8704)

At most this many, newest first; default 100, at most `MAX_HISTORY_LOG`.
