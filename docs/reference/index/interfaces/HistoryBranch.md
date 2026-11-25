# Interface: HistoryBranch

Defined in: [index.ts:7433](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L7433)

A branch in the project's history (Story 9.14).

## Properties

### name

> **name**: `string`

Defined in: [index.ts:7434](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L7434)

***

### current

> **current**: `boolean`

Defined in: [index.ts:7436](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L7436)

Whether the project's files are on this branch now.

***

### commit

> **commit**: `string` \| `null`

Defined in: [index.ts:7438](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L7438)

Its newest commit, or null for a new repository's branch with no commit yet.
