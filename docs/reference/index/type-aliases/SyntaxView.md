# Type Alias: SyntaxView

> **SyntaxView** = \{ `kind`: `"text"`; `text`: `string`; `title?`: `string`; `look?`: [`SyntaxLook`](SyntaxLook.md); \} \| \{ `kind`: `"html"`; `html`: `string`; `title?`: `string`; \} \| \{ `kind`: `"svg"`; `svg`: `string`; `title?`: `string`; \} \| \{ `kind`: `"image"`; `path`: `string`; `width?`: `number`; `title?`: `string`; \} \| `null`

Defined in: [index.ts:2259](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L2259)

What `api.editor.onRenderSyntax` returns, drawn by the kernel (AD-4, AD-16): `text` plain text,
`html` and `svg` through the kernel's sanitizers, `image` a document image by project-relative
path (optionally at `width` pixels). `title` is a hover tip; `look` dresses a text view.
`null` leaves the match as styled text.
