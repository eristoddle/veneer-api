# Interface: FakeSavedAttachment

Defined in: [testing.ts:335](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/testing.ts#L335)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:336](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/testing.ts#L336)

***

### name

> **name**: `string`

Defined in: [testing.ts:337](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/testing.ts#L337)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:339](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/testing.ts#L339)

The link the fake returned, or null when the call was made to fail.
