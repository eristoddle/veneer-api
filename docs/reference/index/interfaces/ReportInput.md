# Interface: ReportInput

Defined in: [index.ts:7676](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7676)

What a plugin hands `api.reports.save`: its own JSON in `data`, and a title and summary for lists.

## Properties

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7678](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7678)

One line naming the run, for a history row ("Sapling, 82% likely AI"). At most 200 characters.

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7680](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7680)

An optional second line (a score, a count). At most 500 characters.

***

### data

> `readonly` **data**: `unknown`

Defined in: [index.ts:7682](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7682)

The plugin's own data: anything `JSON.stringify` accepts. Kept as it is.

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7684](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7684)

A hash of the document's text when the report was made, so a plugin can tell a report is stale. At most 128 characters.
