# Interface: FakeHistory

Defined in: [testing.ts:268](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L268)

The fake `api.history` (Story 9.13): one branch, `main`, held in memory.

## Properties

### repository

> **repository**: `boolean`

Defined in: [testing.ts:270](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L270)

Whether `init` ran (or the test set it).

***

### commits

> `readonly` **commits**: [`FakeHistoryCommit`](FakeHistoryCommit.md)[]

Defined in: [testing.ts:272](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L272)

Every commit on every branch, oldest first, each with the files as of it.

***

### branches

> `readonly` **branches**: `Map`\<`string`, `string` \| `null`\>

Defined in: [testing.ts:274](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L274)

Branch names to their newest commit ID (null before the first commit); starts with `main`.

***

### current

> **current**: `string`

Defined in: [testing.ts:276](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L276)

The branch the project's files are on.

***

### tags

> `readonly` **tags**: `Map`\<`string`, \{ `commit`: `string`; `message`: `string`; \}\>

Defined in: [testing.ts:278](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L278)

Tag names to the commit they name and their message.

***

### remotes

> `readonly` **remotes**: `Map`\<`string`, `string`\>

Defined in: [testing.ts:280](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L280)

Remote names to addresses (`setRemote`).

***

### syncs

> `readonly` **syncs**: [`HistorySyncOptions`](../../index/interfaces/HistorySyncOptions.md)[]

Defined in: [testing.ts:282](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L282)

Every `sync` call, in order (the fake has no network: a sync only records).

***

### syncResult?

> `optional` **syncResult?**: [`HistorySyncResult`](../../index/interfaces/HistorySyncResult.md)

Defined in: [testing.ts:284](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L284)

What the next `sync` resolves with; by default it reports a push.
