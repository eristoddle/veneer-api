# Interface: FakeSavedAttachment

Defined in: [testing.ts:341](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/testing.ts#L341)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:342](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/testing.ts#L342)

***

### name

> **name**: `string`

Defined in: [testing.ts:343](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/testing.ts#L343)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:345](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/testing.ts#L345)

The link the fake returned, or null when the call was made to fail.
