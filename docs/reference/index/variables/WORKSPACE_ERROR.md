# Variable: WORKSPACE\_ERROR

> `const` **WORKSPACE\_ERROR**: `object`

Defined in: [index.ts:8961](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8961)

Error codes from `api.workspace.createFromTemplate` (Epic 20).

## Type Declaration

### cancelled

> `readonly` **cancelled**: `"workspace/cancelled"` = `'workspace/cancelled'`

The writer cancelled the title question.

### noTemplate

> `readonly` **noTemplate**: `"workspace/no-template"` = `'workspace/no-template'`

The open project's type has no template with that ID.

### badDate

> `readonly` **badDate**: `"workspace/bad-date"` = `'workspace/bad-date'`

`createFromTemplate` got a `date` that is not an ISO date naming a real day (0.55.0).

### badLook

> `readonly` **badLook**: `"workspace/bad-look"` = `'workspace/bad-look'`

`setPageLook` named a font the plugin does not declare, or a color that is not one (0.55.0).

### badPattern

> `readonly` **badPattern**: `"workspace/bad-pattern"` = `'workspace/bad-pattern'`

`createFromTemplate` got a `pattern` that is not a safe `.md` name pattern (0.55.0).

### badSuggestions

> `readonly` **badSuggestions**: `"workspace/bad-suggestions"` = `'workspace/bad-suggestions'`

`setFieldSuggestions` got something that is not a short list of short strings (0.68.0).
