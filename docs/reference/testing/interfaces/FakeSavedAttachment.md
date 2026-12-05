# Interface: FakeSavedAttachment

Defined in: [testing.ts:406](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/testing.ts#L406)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:407](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/testing.ts#L407)

***

### name

> **name**: `string`

Defined in: [testing.ts:408](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/testing.ts#L408)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:410](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/testing.ts#L410)

The link the fake returned, or null when the call was made to fail.
