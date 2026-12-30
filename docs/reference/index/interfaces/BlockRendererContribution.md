# Interface: BlockRendererContribution

Defined in: [index.ts:2375](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2375)

A fenced-block renderer contribution (Story 9.4, AD-19): a plugin that draws fenced code
blocks of some languages. `id` is the full contribution ID, `<pluginId>:<name>`. `languages`
lists info-string languages (lowercase, as written after the opening fence, e.g. `mermaid`),
or is `["*"]` for every fenced block. A block goes to the most specific declaration: a
language named by one renderer beats `"*"`; among equals the first registered wins. The plugin
attaches the handler with `api.editor.registerBlockRenderer`; declare an activation event
(such as `app:started`) so it is loaded before blocks need it.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2376](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2376)

***

### languages

> **languages**: `string`[]

Defined in: [index.ts:2377](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2377)
