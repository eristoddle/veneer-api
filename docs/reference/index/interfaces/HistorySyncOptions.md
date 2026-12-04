# Interface: HistorySyncOptions

Defined in: [index.ts:8083](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8083)

What `api.history.sync` syncs (Story 9.18).

## Properties

### remote?

> `optional` **remote?**: `string`

Defined in: [index.ts:8085](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8085)

The remote's name; default `origin`.

***

### branch?

> `optional` **branch?**: `string`

Defined in: [index.ts:8087](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8087)

The branch; default (and only) the current one.

***

### token?

> `optional` **token?**: `string`

Defined in: [index.ts:8089](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8089)

A token for the host, read from `api.secrets`; sent as the HTTP Basic password.

***

### username?

> `optional` **username?**: `string`

Defined in: [index.ts:8091](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8091)

The HTTP Basic user name with the token; default `x-access-token` (GitHub accepts it).
