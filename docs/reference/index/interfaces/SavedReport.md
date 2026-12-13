# Interface: SavedReport

Defined in: [index.ts:7767](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7767)

A saved report with the plugin's own `data`.

## Extends

- [`ReportEntry`](ReportEntry.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [index.ts:7754](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7754)

Sortable and unique: a UTC timestamp and a short random suffix.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`id`](ReportEntry.md#id)

***

### createdAt

> `readonly` **createdAt**: `string`

Defined in: [index.ts:7756](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7756)

When it was saved, ISO 8601 UTC.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`createdAt`](ReportEntry.md#createdat)

***

### docPath

> `readonly` **docPath**: `string`

Defined in: [index.ts:7758](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7758)

The project-relative path of the document it is about (it follows a rename).

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`docPath`](ReportEntry.md#docpath)

***

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7759](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7759)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`title`](ReportEntry.md#title)

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7760](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7760)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`summary`](ReportEntry.md#summary)

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7761](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7761)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`docHash`](ReportEntry.md#dochash)

***

### bytes

> `readonly` **bytes**: `number`

Defined in: [index.ts:7763](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7763)

The size of the saved file in bytes.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`bytes`](ReportEntry.md#bytes)

***

### data

> `readonly` **data**: `unknown`

Defined in: [index.ts:7768](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7768)
