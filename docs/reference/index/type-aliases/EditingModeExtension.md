# Type Alias: EditingModeExtension

> **EditingModeExtension** = `unknown`

Defined in: [index.ts:2149](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2149)

A mode's CodeMirror 6 extension set: a CM6 `Extension` handed to the editor as-is (the
raw-CM6 escape hatch, unstable and unenforced). Typed `unknown` so `@veneer/api` takes no
CodeMirror dependency. A mode must only draw: decorations, widgets, view plugins, themes
(AD-7). It must not change the text or override the base editor (read-only, spellcheck
attributes, keymaps, theme), even though raw CM6 makes that possible.
