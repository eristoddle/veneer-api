# Interface: PromptContextContribution

Defined in: [index.ts:6542](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6542)

`contributes.promptContext` (Epic 46.3, AD-5): the project type whose open projects get this
plugin's context in the selection box. `projectType` is a full type ID (`<pluginId>/<typeId>`),
which the open project's type must be or extend. Example:
`"promptContext": { "projectType": "fiction/novel" }`.

## Properties

### projectType

> **projectType**: `string`

Defined in: [index.ts:6543](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6543)
