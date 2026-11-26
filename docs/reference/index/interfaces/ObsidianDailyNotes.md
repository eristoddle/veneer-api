# Interface: ObsidianDailyNotes

Defined in: [index.ts:1697](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L1697)

Obsidian's daily-notes settings in the open project (`.obsidian/daily-notes.json`), as
`api.workspace.obsidianDailyNotes` reads them (Story 28.4). Obsidian's own defaults fill what
the file leaves out.

## Properties

### folder

> **folder**: `string`

Defined in: [index.ts:1699](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L1699)

The folder daily notes live in, project-relative, no slashes at the ends; '' for the root.

***

### format

> **format**: `string`

Defined in: [index.ts:1701](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L1701)

A moment-style date format, `YYYY-MM-DD` by default; may hold `/` for sub-folders.

***

### template

> **template**: `string`

Defined in: [index.ts:1703](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L1703)

A project-relative path to the template note, or '' for none.
