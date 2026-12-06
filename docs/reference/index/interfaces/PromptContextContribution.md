# Interface: PromptContextContribution

Defined in: [index.ts:6676](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6676)

`contributes.promptContext` (Epic 46.3, AD-5): the project type whose open projects get this
plugin's context in the selection box. `projectType` is a full type ID (`<pluginId>/<typeId>`),
which the open project's type must be or extend. Example:
`"promptContext": { "projectType": "fiction/novel" }`.

## Properties

### projectType

> **projectType**: `string`

Defined in: [index.ts:6677](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6677)
