# Interface: FakeSavedAttachment

Defined in: [testing.ts:425](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/testing.ts#L425)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:426](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/testing.ts#L426)

***

### name

> **name**: `string`

Defined in: [testing.ts:427](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/testing.ts#L427)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:429](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/testing.ts#L429)

The link the fake returned, or null when the call was made to fail.
