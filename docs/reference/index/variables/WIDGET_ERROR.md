# Variable: WIDGET\_ERROR

> `const` **WIDGET\_ERROR**: `object`

Defined in: [index.ts:6763](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6763)

Error codes for `api.widgets` and a widget package (Epic 90, 0.88.0).

## Type Declaration

### readOnly

> `readonly` **readOnly**: `"widget/read-only"` = `'widget/read-only'`

A widget wrote to the project without `writes: true` in its manifest entry.

### undeclared

> `readonly` **undeclared**: `"widget/undeclared"` = `'widget/undeclared'`

A widget id the plugin's manifest does not declare.

### badView

> `readonly` **badView**: `"widget/bad-view"` = `'widget/bad-view'`

A card view with a `DomView` or a malformed row.
