# Interface: ReportInput

Defined in: [index.ts:7344](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7344)

What a plugin hands `api.reports.save`: its own JSON in `data`, and a title and summary for lists.

## Properties

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7346](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7346)

One line naming the run, for a history row ("Sapling, 82% likely AI"). At most 200 characters.

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7348](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7348)

An optional second line (a score, a count). At most 500 characters.

***

### data

> `readonly` **data**: `unknown`

Defined in: [index.ts:7350](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7350)

The plugin's own data: anything `JSON.stringify` accepts. Kept as it is.

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7352](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7352)

A hash of the document's text when the report was made, so a plugin can tell a report is stale. At most 128 characters.
