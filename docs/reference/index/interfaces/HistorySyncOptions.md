# Interface: HistorySyncOptions

Defined in: [index.ts:7903](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L7903)

What `api.history.sync` syncs (Story 9.18).

## Properties

### remote?

> `optional` **remote?**: `string`

Defined in: [index.ts:7905](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L7905)

The remote's name; default `origin`.

***

### branch?

> `optional` **branch?**: `string`

Defined in: [index.ts:7907](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L7907)

The branch; default (and only) the current one.

***

### token?

> `optional` **token?**: `string`

Defined in: [index.ts:7909](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L7909)

A token for the host, read from `api.secrets`; sent as the HTTP Basic password.

***

### username?

> `optional` **username?**: `string`

Defined in: [index.ts:7911](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L7911)

The HTTP Basic user name with the token; default `x-access-token` (GitHub accepts it).
