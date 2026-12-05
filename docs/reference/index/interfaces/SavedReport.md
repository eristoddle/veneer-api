# Interface: SavedReport

Defined in: [index.ts:7476](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7476)

A saved report with the plugin's own `data`.

## Extends

- [`ReportEntry`](ReportEntry.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [index.ts:7463](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7463)

Sortable and unique: a UTC timestamp and a short random suffix.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`id`](ReportEntry.md#id)

***

### createdAt

> `readonly` **createdAt**: `string`

Defined in: [index.ts:7465](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7465)

When it was saved, ISO 8601 UTC.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`createdAt`](ReportEntry.md#createdat)

***

### docPath

> `readonly` **docPath**: `string`

Defined in: [index.ts:7467](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7467)

The project-relative path of the document it is about (it follows a rename).

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`docPath`](ReportEntry.md#docpath)

***

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7468](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7468)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`title`](ReportEntry.md#title)

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7469](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7469)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`summary`](ReportEntry.md#summary)

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7470](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7470)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`docHash`](ReportEntry.md#dochash)

***

### bytes

> `readonly` **bytes**: `number`

Defined in: [index.ts:7472](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7472)

The size of the saved file in bytes.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`bytes`](ReportEntry.md#bytes)

***

### data

> `readonly` **data**: `unknown`

Defined in: [index.ts:7477](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7477)
