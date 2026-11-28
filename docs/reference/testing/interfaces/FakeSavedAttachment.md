# Interface: FakeSavedAttachment

Defined in: [testing.ts:391](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L391)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:392](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L392)

***

### name

> **name**: `string`

Defined in: [testing.ts:393](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L393)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:395](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/testing.ts#L395)

The link the fake returned, or null when the call was made to fail.
