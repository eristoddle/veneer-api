# Interface: FakeSavedAttachment

Defined in: [testing.ts:345](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/testing.ts#L345)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:346](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/testing.ts#L346)

***

### name

> **name**: `string`

Defined in: [testing.ts:347](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/testing.ts#L347)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:349](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/testing.ts#L349)

The link the fake returned, or null when the call was made to fail.
