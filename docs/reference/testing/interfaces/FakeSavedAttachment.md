# Interface: FakeSavedAttachment

Defined in: [testing.ts:343](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L343)

One `api.vault.saveAttachment` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:344](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L344)

***

### name

> **name**: `string`

Defined in: [testing.ts:345](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L345)

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:347](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L347)

The link the fake returned, or null when the call was made to fail.
