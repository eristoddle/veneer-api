# Interface: FakeSavedAttachment

Defined in: [testing.ts:393](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L393)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:394](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L394)

***

### name

> **name**: `string`

Defined in: [testing.ts:395](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L395)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:397](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/testing.ts#L397)

The link the fake returned, or null when the call was made to fail.
