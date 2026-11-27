# Interface: FakeSavedImage

Defined in: testing.ts:364

One `api.vault.saveImage` call, as the fake host recorded it.

## Properties

### bytes

> **bytes**: `Uint8Array`

Defined in: testing.ts:365

***

### name

> **name**: `string` \| `undefined`

Defined in: testing.ts:367

The dropped file's name; undefined for a paste.

***

### link

> **link**: `string` \| `null`

Defined in: testing.ts:369

The link the fake returned, or null when the call was made to fail.
