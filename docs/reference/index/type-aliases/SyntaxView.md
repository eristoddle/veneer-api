# Type Alias: SyntaxView

> **SyntaxView** = \{ `kind`: `"text"`; `text`: `string`; `title?`: `string`; `look?`: [`SyntaxLook`](SyntaxLook.md); \} \| \{ `kind`: `"html"`; `html`: `string`; `title?`: `string`; \} \| \{ `kind`: `"svg"`; `svg`: `string`; `title?`: `string`; \} \| \{ `kind`: `"image"`; `path`: `string`; `width?`: `number`; `title?`: `string`; \} \| `null`

Defined in: [index.ts:2270](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2270)

What `api.editor.onRenderSyntax` returns, drawn by the kernel (AD-4, AD-16): `text` plain text,
`html` and `svg` through the kernel's sanitizers, `image` a document image by project-relative
path (optionally at `width` pixels). `title` is a hover tip; `look` dresses a text view.
`null` leaves the match as styled text.
