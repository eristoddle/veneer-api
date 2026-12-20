# Interface: ReportInput

Defined in: [index.ts:7792](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7792)

What a plugin hands `api.reports.save`: its own JSON in `data`, and a title and summary for lists.

## Properties

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7794](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7794)

One line naming the run, for a history row ("Sapling, 82% likely AI"). At most 200 characters.

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7796](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7796)

An optional second line (a score, a count). At most 500 characters.

***

### data

> `readonly` **data**: `unknown`

Defined in: [index.ts:7798](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7798)

The plugin's own data: anything `JSON.stringify` accepts. Kept as it is.

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7800](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7800)

A hash of the document's text when the report was made, so a plugin can tell a report is stale. At most 128 characters.
