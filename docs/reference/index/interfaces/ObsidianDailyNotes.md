# Interface: ObsidianDailyNotes

Defined in: [index.ts:1799](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L1799)

Obsidian's daily-notes settings in the open project (`.obsidian/daily-notes.json`), as
`api.workspace.obsidianDailyNotes` reads them (Story 28.4). Obsidian's own defaults fill what
the file leaves out.

## Properties

### folder

> **folder**: `string`

Defined in: [index.ts:1801](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L1801)

The folder daily notes live in, project-relative, no slashes at the ends; '' for the root.

***

### format

> **format**: `string`

Defined in: [index.ts:1803](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L1803)

A moment-style date format, `YYYY-MM-DD` by default; may hold `/` for sub-folders.

***

### template

> **template**: `string`

Defined in: [index.ts:1805](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L1805)

A project-relative path to the template note, or '' for none.
