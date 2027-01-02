# Interface: FakeSavedAttachment

Defined in: [testing.ts:425](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/testing.ts#L425)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:426](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/testing.ts#L426)

***

### name

> **name**: `string`

Defined in: [testing.ts:427](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/testing.ts#L427)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:429](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/testing.ts#L429)

The link the fake returned, or null when the call was made to fail.
