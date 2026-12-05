# Interface: HistorySyncResult

Defined in: [index.ts:8246](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L8246)

What a sync did (Story 9.18).

## Properties

### fetched

> **fetched**: `boolean`

Defined in: [index.ts:8248](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L8248)

The remote had commits this project did not.

***

### merged

> **merged**: `"none"` \| `"fast-forward"` \| `"merge"`

Defined in: [index.ts:8250](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L8250)

How they came in: not at all, by fast-forward, or by a merge commit.

***

### pushed

> **pushed**: `boolean`

Defined in: [index.ts:8252](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L8252)

This project's commits went to the remote.

***

### upToDate

> **upToDate**: `boolean`

Defined in: [index.ts:8254](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L8254)

Nothing moved either way.

***

### commit

> **commit**: [`HistoryCommit`](HistoryCommit.md) \| `null`

Defined in: [index.ts:8256](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L8256)

The merge commit, when `merged` is `merge`; otherwise null.
