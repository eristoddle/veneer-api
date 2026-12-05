# Interface: ProjectSummaryContribution

Defined in: [index.ts:9071](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9071)

One summary a plugin offers: which project types it summarizes. The handler is attached with
`api.projects.registerSummary`. Added in 0.91.0.

## Example

```ts
// manifest.json: { "contributes": { "projectSummaries": [{ "id": "my-plugin:summary", "projectType": "my-plugin/notes" }] } }
const summary: ProjectSummaryContribution = { id: 'my-plugin:summary', projectType: 'my-plugin/notes' }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:9073](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9073)

`<pluginId>:<name>`.

***

### projectType

> **projectType**: `string` \| `string`[]

Defined in: [index.ts:9075](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9075)

The project type id (or several) this summary is for; a project whose type extends it is included.
