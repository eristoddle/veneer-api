# Interface: ProjectReportItem

Defined in: [index.ts:9563](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9563)

What one summary came to for one project: the plugin's data, or a note saying why there is none.

## Example

```ts
const item: ProjectReportItem = { summaryId: 'freelance:summary', pluginId: 'freelance', pluginName: 'Freelance', summary: null, note: "Couldn't summarize (Freelance)" }
```

## Properties

### summaryId

> **summaryId**: `string`

Defined in: [index.ts:9564](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9564)

***

### pluginId

> **pluginId**: `string`

Defined in: [index.ts:9565](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9565)

***

### pluginName

> **pluginName**: `string`

Defined in: [index.ts:9566](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9566)

***

### summary

> **summary**: [`ProjectSummary`](ProjectSummary.md) \| `null`

Defined in: [index.ts:9568](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9568)

The summary, cleaned by the kernel; null when it failed.

***

### note

> **note**: `string` \| `null`

Defined in: [index.ts:9570](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9570)

"Couldn't summarize" naming the plugin when there is no summary.
