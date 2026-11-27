# Interface: HistorySyncOptions

Defined in: index.ts:7893

What `api.history.sync` syncs (Story 9.18).

## Properties

### remote?

> `optional` **remote?**: `string`

Defined in: index.ts:7895

The remote's name; default `origin`.

***

### branch?

> `optional` **branch?**: `string`

Defined in: index.ts:7897

The branch; default (and only) the current one.

***

### token?

> `optional` **token?**: `string`

Defined in: index.ts:7899

A token for the host, read from `api.secrets`; sent as the HTTP Basic password.

***

### username?

> `optional` **username?**: `string`

Defined in: index.ts:7901

The HTTP Basic user name with the token; default `x-access-token` (GitHub accepts it).
