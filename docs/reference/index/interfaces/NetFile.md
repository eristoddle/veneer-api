# Interface: NetFile

Defined in: [index.ts:7108](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7108)

A file in a multipart upload (Story 9.8).

## Properties

### name

> **name**: `string`

Defined in: [index.ts:7110](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7110)

The file name the service sees.

***

### type?

> `optional` **type?**: `string`

Defined in: [index.ts:7112](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7112)

Its media type; `application/octet-stream` when left out.

***

### data

> **data**: `Uint8Array`

Defined in: [index.ts:7113](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L7113)
