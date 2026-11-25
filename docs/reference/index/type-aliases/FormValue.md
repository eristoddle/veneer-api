# Type Alias: FormValue

> **FormValue** = `string` \| `number` \| `boolean` \| `string`[] \| `null`

Defined in: [index.ts:2791](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2791)

A form field's value: a string for `text`, `longtext`, `date`, and `choice` (a date is
`YYYY-MM-DD`); a number or null for `number`; a string array for `tags`; a boolean for `toggle`;
an API path or null for `document`.
