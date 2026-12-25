# Interface: SavedReport

Defined in: [index.ts:7996](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7996)

A saved report with the plugin's own `data`.

## Extends

- [`ReportEntry`](ReportEntry.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [index.ts:7983](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7983)

Sortable and unique: a UTC timestamp and a short random suffix.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`id`](ReportEntry.md#id)

***

### createdAt

> `readonly` **createdAt**: `string`

Defined in: [index.ts:7985](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7985)

When it was saved, ISO 8601 UTC.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`createdAt`](ReportEntry.md#createdat)

***

### docPath

> `readonly` **docPath**: `string`

Defined in: [index.ts:7987](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7987)

The project-relative path of the document it is about (it follows a rename).

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`docPath`](ReportEntry.md#docpath)

***

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7988](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7988)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`title`](ReportEntry.md#title)

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7989](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7989)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`summary`](ReportEntry.md#summary)

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7990](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7990)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`docHash`](ReportEntry.md#dochash)

***

### bytes

> `readonly` **bytes**: `number`

Defined in: [index.ts:7992](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7992)

The size of the saved file in bytes.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`bytes`](ReportEntry.md#bytes)

***

### data

> `readonly` **data**: `unknown`

Defined in: [index.ts:7997](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7997)
