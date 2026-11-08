# Interface: ObsidianDailyNotes

Defined in: [index.ts:1019](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1019)

Obsidian's daily-notes settings in the open project (`.obsidian/daily-notes.json`), as
`api.workspace.obsidianDailyNotes` reads them (Story 28.4). Obsidian's own defaults fill what
the file leaves out.

## Properties

### folder

> **folder**: `string`

Defined in: [index.ts:1021](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1021)

The folder daily notes live in, project-relative, no slashes at the ends; '' for the root.

***

### format

> **format**: `string`

Defined in: [index.ts:1023](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1023)

A moment-style date format, `YYYY-MM-DD` by default; may hold `/` for sub-folders.

***

### template

> **template**: `string`

Defined in: [index.ts:1025](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L1025)

A project-relative path to the template note, or '' for none.
