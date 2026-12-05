# Interface: HistorySyncResult

Defined in: [index.ts:8187](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8187)

What a sync did (Story 9.18).

## Properties

### fetched

> **fetched**: `boolean`

Defined in: [index.ts:8189](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8189)

The remote had commits this project did not.

***

### merged

> **merged**: `"none"` \| `"fast-forward"` \| `"merge"`

Defined in: [index.ts:8191](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8191)

How they came in: not at all, by fast-forward, or by a merge commit.

***

### pushed

> **pushed**: `boolean`

Defined in: [index.ts:8193](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8193)

This project's commits went to the remote.

***

### upToDate

> **upToDate**: `boolean`

Defined in: [index.ts:8195](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8195)

Nothing moved either way.

***

### commit

> **commit**: [`HistoryCommit`](HistoryCommit.md) \| `null`

Defined in: [index.ts:8197](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8197)

The merge commit, when `merged` is `merge`; otherwise null.
