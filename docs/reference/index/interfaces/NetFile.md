# Interface: NetFile

Defined in: [index.ts:6556](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6556)

A file in a multipart upload (Story 9.8).

## Properties

### name

> **name**: `string`

Defined in: [index.ts:6558](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6558)

The file name the service sees.

***

### type?

> `optional` **type?**: `string`

Defined in: [index.ts:6560](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6560)

Its media type; `application/octet-stream` when left out.

***

### data

> **data**: `Uint8Array`

Defined in: [index.ts:6561](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6561)
