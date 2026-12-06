# Interface: ReportInput

Defined in: [index.ts:7531](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L7531)

What a plugin hands `api.reports.save`: its own JSON in `data`, and a title and summary for lists.

## Properties

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7533](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L7533)

One line naming the run, for a history row ("Sapling, 82% likely AI"). At most 200 characters.

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7535](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L7535)

An optional second line (a score, a count). At most 500 characters.

***

### data

> `readonly` **data**: `unknown`

Defined in: [index.ts:7537](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L7537)

The plugin's own data: anything `JSON.stringify` accepts. Kept as it is.

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7539](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L7539)

A hash of the document's text when the report was made, so a plugin can tell a report is stale. At most 128 characters.
