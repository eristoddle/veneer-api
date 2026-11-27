# Interface: HistorySyncResult

Defined in: index.ts:7905

What a sync did (Story 9.18).

## Properties

### fetched

> **fetched**: `boolean`

Defined in: index.ts:7907

The remote had commits this project did not.

***

### merged

> **merged**: `"none"` \| `"fast-forward"` \| `"merge"`

Defined in: index.ts:7909

How they came in: not at all, by fast-forward, or by a merge commit.

***

### pushed

> **pushed**: `boolean`

Defined in: index.ts:7911

This project's commits went to the remote.

***

### upToDate

> **upToDate**: `boolean`

Defined in: index.ts:7913

Nothing moved either way.

***

### commit

> **commit**: [`HistoryCommit`](HistoryCommit.md) \| `null`

Defined in: index.ts:7915

The merge commit, when `merged` is `merge`; otherwise null.
