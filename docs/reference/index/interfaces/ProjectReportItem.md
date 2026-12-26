# Interface: ProjectReportItem

Defined in: [index.ts:10092](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10092)

What one summary came to for one project: the plugin's data, or a note saying why there is none.

## Example

```ts
const item: ProjectReportItem = { summaryId: 'freelance:summary', pluginId: 'freelance', pluginName: 'Freelance', summary: null, note: "Couldn't summarize (Freelance)" }
```

## Properties

### summaryId

> **summaryId**: `string`

Defined in: [index.ts:10093](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10093)

***

### pluginId

> **pluginId**: `string`

Defined in: [index.ts:10094](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10094)

***

### pluginName

> **pluginName**: `string`

Defined in: [index.ts:10095](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10095)

***

### summary

> **summary**: [`ProjectSummary`](ProjectSummary.md) \| `null`

Defined in: [index.ts:10097](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10097)

The summary, cleaned by the kernel; null when it failed.

***

### note

> **note**: `string` \| `null`

Defined in: [index.ts:10099](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10099)

"Couldn't summarize" naming the plugin when there is no summary.
