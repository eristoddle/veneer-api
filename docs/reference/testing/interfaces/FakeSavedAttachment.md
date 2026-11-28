# Interface: FakeSavedAttachment

Defined in: [testing.ts:356](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/testing.ts#L356)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:357](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/testing.ts#L357)

***

### name

> **name**: `string`

Defined in: [testing.ts:358](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/testing.ts#L358)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:360](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/testing.ts#L360)

The link the fake returned, or null when the call was made to fail.
