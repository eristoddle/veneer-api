# Interface: PromptContextContribution

Defined in: [index.ts:6663](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6663)

`contributes.promptContext` (Epic 46.3, AD-5): the project type whose open projects get this
plugin's context in the selection box. `projectType` is a full type ID (`<pluginId>/<typeId>`),
which the open project's type must be or extend. Example:
`"promptContext": { "projectType": "fiction/novel" }`.

## Properties

### projectType

> **projectType**: `string`

Defined in: [index.ts:6664](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6664)
