# Interface: FakeSavedImage

Defined in: [testing.ts:414](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L414)

One `api.vault.saveImage` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:415](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L415)

***

### name

> **name**: `string` \| `undefined`

Defined in: [testing.ts:417](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L417)

The dropped file's name; undefined for a paste.

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:419](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/testing.ts#L419)

The link the fake returned, or null when the call was made to fail.
