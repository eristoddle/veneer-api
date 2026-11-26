# Interface: FakeSavedImage

Defined in: [testing.ts:351](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L351)

One `api.vault.saveImage` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: [testing.ts:352](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L352)

***

### name

> **name**: `string` \| `undefined`

Defined in: [testing.ts:354](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L354)

The dropped file's name; undefined for a paste.

***

### link

> **link**: `string` \| `null`

Defined in: [testing.ts:356](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/testing.ts#L356)

The link the fake returned, or null when the call was made to fail.
