# Interface: FakeSavedAttachment

Defined in: [testing.ts:240](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L240)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:241](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L241)

***

### name

> **name**: `string`

Defined in: [testing.ts:242](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L242)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:244](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/testing.ts#L244)

The link the fake returned, or null when the call was made to fail.
