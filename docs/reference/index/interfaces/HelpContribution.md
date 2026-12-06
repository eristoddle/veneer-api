# Interface: HelpContribution

Defined in: [index.ts:6962](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6962)

`contributes.help` (Story 31.1, AD-5): the plugin's Help chapter. `file` is a markdown file
inside the plugin folder (no leading `/`, no `..`, ending in `.md`); `title` defaults to the
plugin's `name`. The kernel reads the file only when the writer opens the chapter, so no
plugin code runs to show it. In the chapter, a link `[New note](command:my-plugin:new-note)`
runs that command (and closes Help); only `command:` and `https:` links are live. Example:
`"help": { "file": "HELP.md", "title": "My plugin" }`.

## Properties

### file

> **file**: `string`

Defined in: [index.ts:6963](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6963)

***

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:6964](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6964)
