# Interface: FakeSavedAttachment

Defined in: [testing.ts:398](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L398)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:399](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L399)

***

### name

> **name**: `string`

Defined in: [testing.ts:400](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L400)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:402](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/testing.ts#L402)

The link the fake returned, or null when the call was made to fail.
