# Interface: FakeSavedAttachment

Defined in: [testing.ts:406](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L406)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:407](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L407)

***

### name

> **name**: `string`

Defined in: [testing.ts:408](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L408)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:410](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L410)

The link the fake returned, or null when the call was made to fail.
