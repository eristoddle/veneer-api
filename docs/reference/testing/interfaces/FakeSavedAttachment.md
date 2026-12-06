# Interface: FakeSavedAttachment

Defined in: [testing.ts:406](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/testing.ts#L406)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:407](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/testing.ts#L407)

***

### name

> **name**: `string`

Defined in: [testing.ts:408](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/testing.ts#L408)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:410](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/testing.ts#L410)

The link the fake returned, or null when the call was made to fail.
