# Interface: FakeSavedAttachment

Defined in: [testing.ts:425](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/testing.ts#L425)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:426](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/testing.ts#L426)

***

### name

> **name**: `string`

Defined in: [testing.ts:427](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/testing.ts#L427)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:429](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/testing.ts#L429)

The link the fake returned, or null when the call was made to fail.
