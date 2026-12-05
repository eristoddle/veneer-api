# Interface: HistorySyncResult

Defined in: [index.ts:8095](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8095)

What a sync did (Story 9.18).

## Properties

### fetched

> **fetched**: `boolean`

Defined in: [index.ts:8097](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8097)

The remote had commits this project did not.

***

### merged

> **merged**: `"none"` \| `"fast-forward"` \| `"merge"`

Defined in: [index.ts:8099](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8099)

How they came in: not at all, by fast-forward, or by a merge commit.

***

### pushed

> **pushed**: `boolean`

Defined in: [index.ts:8101](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8101)

This project's commits went to the remote.

***

### upToDate

> **upToDate**: `boolean`

Defined in: [index.ts:8103](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8103)

Nothing moved either way.

***

### commit

> **commit**: [`HistoryCommit`](HistoryCommit.md) \| `null`

Defined in: [index.ts:8105](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8105)

The merge commit, when `merged` is `merge`; otherwise null.
