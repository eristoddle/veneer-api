# Interface: ProjectReportItem

Defined in: [index.ts:9216](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9216)

What one summary came to for one project: the plugin's data, or a note saying why there is none.

## Example

```ts
const item: ProjectReportItem = { summaryId: 'freelance:summary', pluginId: 'freelance', pluginName: 'Freelance', summary: null, note: "Couldn't summarize (Freelance)" }
```

## Properties

### summaryId

> **summaryId**: `string`

Defined in: [index.ts:9217](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9217)

***

### pluginId

> **pluginId**: `string`

Defined in: [index.ts:9218](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9218)

***

### pluginName

> **pluginName**: `string`

Defined in: [index.ts:9219](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9219)

***

### summary

> **summary**: [`ProjectSummary`](ProjectSummary.md) \| `null`

Defined in: [index.ts:9221](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9221)

The summary, cleaned by the kernel; null when it failed.

***

### note

> **note**: `string` \| `null`

Defined in: [index.ts:9223](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9223)

"Couldn't summarize" naming the plugin when there is no summary.
