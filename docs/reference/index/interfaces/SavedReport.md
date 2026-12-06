# Interface: SavedReport

Defined in: [index.ts:7558](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7558)

A saved report with the plugin's own `data`.

## Extends

- [`ReportEntry`](ReportEntry.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [index.ts:7545](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7545)

Sortable and unique: a UTC timestamp and a short random suffix.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`id`](ReportEntry.md#id)

***

### createdAt

> `readonly` **createdAt**: `string`

Defined in: [index.ts:7547](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7547)

When it was saved, ISO 8601 UTC.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`createdAt`](ReportEntry.md#createdat)

***

### docPath

> `readonly` **docPath**: `string`

Defined in: [index.ts:7549](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7549)

The project-relative path of the document it is about (it follows a rename).

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`docPath`](ReportEntry.md#docpath)

***

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7550](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7550)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`title`](ReportEntry.md#title)

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7551](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7551)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`summary`](ReportEntry.md#summary)

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7552](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7552)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`docHash`](ReportEntry.md#dochash)

***

### bytes

> `readonly` **bytes**: `number`

Defined in: [index.ts:7554](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7554)

The size of the saved file in bytes.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`bytes`](ReportEntry.md#bytes)

***

### data

> `readonly` **data**: `unknown`

Defined in: [index.ts:7559](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7559)
