# Interface: SavedReport

Defined in: [index.ts:7819](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7819)

A saved report with the plugin's own `data`.

## Extends

- [`ReportEntry`](ReportEntry.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [index.ts:7806](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7806)

Sortable and unique: a UTC timestamp and a short random suffix.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`id`](ReportEntry.md#id)

***

### createdAt

> `readonly` **createdAt**: `string`

Defined in: [index.ts:7808](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7808)

When it was saved, ISO 8601 UTC.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`createdAt`](ReportEntry.md#createdat)

***

### docPath

> `readonly` **docPath**: `string`

Defined in: [index.ts:7810](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7810)

The project-relative path of the document it is about (it follows a rename).

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`docPath`](ReportEntry.md#docpath)

***

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7811](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7811)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`title`](ReportEntry.md#title)

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7812](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7812)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`summary`](ReportEntry.md#summary)

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7813](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7813)

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`docHash`](ReportEntry.md#dochash)

***

### bytes

> `readonly` **bytes**: `number`

Defined in: [index.ts:7815](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7815)

The size of the saved file in bytes.

#### Inherited from

[`ReportEntry`](ReportEntry.md).[`bytes`](ReportEntry.md#bytes)

***

### data

> `readonly` **data**: `unknown`

Defined in: [index.ts:7820](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7820)
