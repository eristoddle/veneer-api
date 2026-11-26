# Interface: HistorySyncOptions

Defined in: [index.ts:7704](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7704)

What `api.history.sync` syncs (Story 9.18).

## Properties

### remote?

> `optional` **remote?**: `string`

Defined in: [index.ts:7706](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7706)

The remote's name; default `origin`.

***

### branch?

> `optional` **branch?**: `string`

Defined in: [index.ts:7708](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7708)

The branch; default (and only) the current one.

***

### token?

> `optional` **token?**: `string`

Defined in: [index.ts:7710](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7710)

A token for the host, read from `api.secrets`; sent as the HTTP Basic password.

***

### username?

> `optional` **username?**: `string`

Defined in: [index.ts:7712](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7712)

The HTTP Basic user name with the token; default `x-access-token` (GitHub accepts it).
