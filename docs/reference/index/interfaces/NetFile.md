# Interface: NetFile

Defined in: [index.ts:7354](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7354)

A file in a multipart upload (Story 9.8).

## Properties

### name

> **name**: `string`

Defined in: [index.ts:7356](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7356)

The file name the service sees.

***

### type?

> `optional` **type?**: `string`

Defined in: [index.ts:7358](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7358)

Its media type; `application/octet-stream` when left out.

***

### data

> **data**: `Uint8Array`

Defined in: [index.ts:7359](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7359)
