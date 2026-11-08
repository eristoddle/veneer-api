# Variable: PROJECT\_DATA\_ERROR

> `const` **PROJECT\_DATA\_ERROR**: `object`

Defined in: [index.ts:4649](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4649)

Error codes for `api.projectData` (Story 9.26).

## Type Declaration

### noProject

> `readonly` **noProject**: `"projectData/no-project"` = `'projectData/no-project'`

A loose file is open: project data needs a project folder.

### invalid

> `readonly` **invalid**: `"projectData/invalid"` = `'projectData/invalid'`

The file on disk is not valid JSON; it is left as it is.

### tooLarge

> `readonly` **tooLarge**: `"projectData/too-large"` = `'projectData/too-large'`

A value over 1 MB, or a plugin's data over 20 MB in the project.

### badKey

> `readonly` **badKey**: `"projectData/bad-key"` = `'projectData/bad-key'`

A key that is not allowed.
