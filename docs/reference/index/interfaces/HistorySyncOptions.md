# Interface: HistorySyncOptions

Defined in: [index.ts:7625](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7625)

What `api.history.sync` syncs (Story 9.18).

## Properties

### remote?

> `optional` **remote?**: `string`

Defined in: [index.ts:7627](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7627)

The remote's name; default `origin`.

***

### branch?

> `optional` **branch?**: `string`

Defined in: [index.ts:7629](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7629)

The branch; default (and only) the current one.

***

### token?

> `optional` **token?**: `string`

Defined in: [index.ts:7631](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7631)

A token for the host, read from `api.secrets`; sent as the HTTP Basic password.

***

### username?

> `optional` **username?**: `string`

Defined in: [index.ts:7633](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7633)

The HTTP Basic user name with the token; default `x-access-token` (GitHub accepts it).
