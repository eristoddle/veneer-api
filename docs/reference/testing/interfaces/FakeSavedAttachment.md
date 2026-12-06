# Interface: FakeSavedAttachment

Defined in: [testing.ts:406](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/testing.ts#L406)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:407](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/testing.ts#L407)

***

### name

> **name**: `string`

Defined in: [testing.ts:408](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/testing.ts#L408)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:410](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/testing.ts#L410)

The link the fake returned, or null when the call was made to fail.
