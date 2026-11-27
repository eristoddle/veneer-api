# Interface: HistoryLogOptions

Defined in: index.ts:7853

What `api.history.log` lists (Story 9.13).

## Properties

### path?

> `optional` **path?**: `string`

Defined in: index.ts:7855

Only commits that changed this file (an API path).

***

### branch?

> `optional` **branch?**: `string`

Defined in: index.ts:7857

Read this branch instead of the current one.

***

### limit?

> `optional` **limit?**: `number`

Defined in: index.ts:7859

At most this many, newest first; default 100, at most `MAX_HISTORY_LOG`.
