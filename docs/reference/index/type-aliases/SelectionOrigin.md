# Type Alias: SelectionOrigin

> **SelectionOrigin** = `"pointer"` \| `"keyboard"` \| `"select-all"` \| `"find"` \| `"plugin"`

Defined in: [index.ts:4334](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L4334)

Where a selection change came from. `pointer`: mouse or trackpad; `keyboard`: arrows, typing,
and other keys; `select-all`: Select All; `find`: a find match; `plugin`: a programmatic
change with no user event behind it.
