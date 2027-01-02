# Interface: HelpContribution

Defined in: [index.ts:7382](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7382)

`contributes.help` (Story 31.1, AD-5): the plugin's Help chapter. `file` is a markdown file
inside the plugin folder (no leading `/`, no `..`, ending in `.md`); `title` defaults to the
plugin's `name`. The kernel reads the file only when the writer opens the chapter, so no
plugin code runs to show it. In the chapter, a link `[New note](command:my-plugin:new-note)`
runs that command (and closes Help); only `command:` and `https:` links are live. Example:
`"help": { "file": "HELP.md", "title": "My plugin" }`.

Pictures (0.112.0): `![What it shows](images/name.png)` shows `images/name.png` from the
plugin's folder, and `images/name-dark.png` in the dark theme when it is there. Only PNG files
directly in `images/`, named with letters, digits, `_`, and `-`, up to 1 MB each. A web
address, another folder, a link, or another plugin's file is never read, and a picture that
cannot be shown leaves nothing behind. The chat is given the description, not the file.

## Properties

### file

> **file**: `string`

Defined in: [index.ts:7383](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7383)

***

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:7384](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7384)
