# Interface: FakeSavedAttachment

Defined in: [testing.ts:406](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/testing.ts#L406)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:407](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/testing.ts#L407)

***

### name

> **name**: `string`

Defined in: [testing.ts:408](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/testing.ts#L408)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:410](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/testing.ts#L410)

The link the fake returned, or null when the call was made to fail.
