# Interface: FakeHistory

Defined in: [testing.ts:437](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L437)

The fake `api.history` (Story 9.13): one branch, `main`, held in memory.

## Properties

### repository

> **repository**: `boolean`

Defined in: [testing.ts:439](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L439)

Whether `init` ran (or the test set it).

***

### commits

> `readonly` **commits**: [`FakeHistoryCommit`](FakeHistoryCommit.md)[]

Defined in: [testing.ts:441](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L441)

Every commit on every branch, oldest first, each with the files as of it.

***

### branches

> `readonly` **branches**: `Map`\<`string`, `string` \| `null`\>

Defined in: [testing.ts:443](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L443)

Branch names to their newest commit ID (null before the first commit); starts with `main`.

***

### current

> **current**: `string`

Defined in: [testing.ts:445](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L445)

The branch the project's files are on.

***

### tags

> `readonly` **tags**: `Map`\<`string`, \{ `commit`: `string`; `message`: `string`; \}\>

Defined in: [testing.ts:447](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L447)

Tag names to the commit they name and their message.

***

### remotes

> `readonly` **remotes**: `Map`\<`string`, `string`\>

Defined in: [testing.ts:449](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L449)

Remote names to addresses (`setRemote`).

***

### syncs

> `readonly` **syncs**: [`HistorySyncOptions`](../../index/interfaces/HistorySyncOptions.md)[]

Defined in: [testing.ts:451](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L451)

Every `sync` call, in order (the fake has no network: a sync only records).

***

### syncResult?

> `optional` **syncResult?**: [`HistorySyncResult`](../../index/interfaces/HistorySyncResult.md)

Defined in: [testing.ts:453](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L453)

What the next `sync` resolves with; by default it reports a push.
