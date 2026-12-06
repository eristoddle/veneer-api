# Interface: FakeSavedAttachment

Defined in: [testing.ts:409](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L409)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:410](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L410)

***

### name

> **name**: `string`

Defined in: [testing.ts:411](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L411)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:413](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/testing.ts#L413)

The link the fake returned, or null when the call was made to fail.
