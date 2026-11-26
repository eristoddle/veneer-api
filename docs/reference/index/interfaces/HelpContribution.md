# Interface: HelpContribution

Defined in: [index.ts:6482](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6482)

`contributes.help` (Story 31.1, AD-5): the plugin's Help chapter. `file` is a markdown file
inside the plugin folder (no leading `/`, no `..`, ending in `.md`); `title` defaults to the
plugin's `name`. The kernel reads the file only when the writer opens the chapter, so no
plugin code runs to show it. In the chapter, a link `[New note](command:my-plugin:new-note)`
runs that command (and closes Help); only `command:` and `https:` links are live. Example:
`"help": { "file": "HELP.md", "title": "My plugin" }`.

## Properties

### file

> **file**: `string`

Defined in: [index.ts:6483](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6483)

***

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:6484](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6484)
