# Interface: ProjectReportItem

Defined in: [index.ts:9223](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L9223)

What one summary came to for one project: the plugin's data, or a note saying why there is none.

## Example

```ts
const item: ProjectReportItem = { summaryId: 'freelance:summary', pluginId: 'freelance', pluginName: 'Freelance', summary: null, note: "Couldn't summarize (Freelance)" }
```

## Properties

### summaryId

> **summaryId**: `string`

Defined in: [index.ts:9224](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L9224)

***

### pluginId

> **pluginId**: `string`

Defined in: [index.ts:9225](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L9225)

***

### pluginName

> **pluginName**: `string`

Defined in: [index.ts:9226](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L9226)

***

### summary

> **summary**: [`ProjectSummary`](ProjectSummary.md) \| `null`

Defined in: [index.ts:9228](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L9228)

The summary, cleaned by the kernel; null when it failed.

***

### note

> **note**: `string` \| `null`

Defined in: [index.ts:9230](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L9230)

"Couldn't summarize" naming the plugin when there is no summary.
