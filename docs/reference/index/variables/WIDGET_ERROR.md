# Variable: WIDGET\_ERROR

> `const` **WIDGET\_ERROR**: `object`

Defined in: [index.ts:7047](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7047)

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
