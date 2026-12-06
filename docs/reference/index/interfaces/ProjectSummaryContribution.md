# Interface: ProjectSummaryContribution

Defined in: [index.ts:9292](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L9292)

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

Defined in: [index.ts:9294](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L9294)

`<pluginId>:<name>`.

***

### projectType

> **projectType**: `string` \| `string`[]

Defined in: [index.ts:9296](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L9296)

The project type id (or several) this summary is for; a project whose type extends it is included.
