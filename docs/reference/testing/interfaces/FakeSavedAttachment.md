# Interface: FakeSavedAttachment

Defined in: [testing.ts:401](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/testing.ts#L401)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:402](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/testing.ts#L402)

***

### name

> **name**: `string`

Defined in: [testing.ts:403](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/testing.ts#L403)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:405](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/testing.ts#L405)

The link the fake returned, or null when the call was made to fail.
