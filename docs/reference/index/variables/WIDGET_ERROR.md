# Variable: WIDGET\_ERROR

> `const` **WIDGET\_ERROR**: `object`

Defined in: [index.ts:6972](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6972)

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
