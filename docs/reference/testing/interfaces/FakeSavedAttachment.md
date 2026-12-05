# Interface: FakeSavedAttachment

Defined in: [testing.ts:404](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/testing.ts#L404)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:405](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/testing.ts#L405)

***

### name

> **name**: `string`

Defined in: [testing.ts:406](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/testing.ts#L406)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:408](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/testing.ts#L408)

The link the fake returned, or null when the call was made to fail.
