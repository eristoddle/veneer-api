# Interface: ProjectReportItem

Defined in: [index.ts:9726](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9726)

What one summary came to for one project: the plugin's data, or a note saying why there is none.

## Example

```ts
const item: ProjectReportItem = { summaryId: 'freelance:summary', pluginId: 'freelance', pluginName: 'Freelance', summary: null, note: "Couldn't summarize (Freelance)" }
```

## Properties

### summaryId

> **summaryId**: `string`

Defined in: [index.ts:9727](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9727)

***

### pluginId

> **pluginId**: `string`

Defined in: [index.ts:9728](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9728)

***

### pluginName

> **pluginName**: `string`

Defined in: [index.ts:9729](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9729)

***

### summary

> **summary**: [`ProjectSummary`](ProjectSummary.md) \| `null`

Defined in: [index.ts:9731](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9731)

The summary, cleaned by the kernel; null when it failed.

***

### note

> **note**: `string` \| `null`

Defined in: [index.ts:9733](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9733)

"Couldn't summarize" naming the plugin when there is no summary.
