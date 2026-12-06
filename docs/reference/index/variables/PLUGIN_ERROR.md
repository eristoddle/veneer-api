# Variable: PLUGIN\_ERROR

> `const` **PLUGIN\_ERROR**: `object`

Defined in: [index.ts:8623](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8623)

Error codes the plugin host uses.

## Type Declaration

### undeclaredContribution

> `readonly` **undeclaredContribution**: `"plugin/undeclared-contribution"` = `'plugin/undeclared-contribution'`

### duplicateHandler

> `readonly` **duplicateHandler**: `"plugin/duplicate-handler"` = `'plugin/duplicate-handler'`

### unknownCommand

> `readonly` **unknownCommand**: `"plugin/unknown-command"` = `'plugin/unknown-command'`

### noHandler

> `readonly` **noHandler**: `"plugin/no-handler"` = `'plugin/no-handler'`

### unknownPlugin

> `readonly` **unknownPlugin**: `"plugin/unknown-plugin"` = `'plugin/unknown-plugin'`

`api.plugins.manifest` named an ID no plugin or theme has. Added in 0.60.0.

### unavailable

> `readonly` **unavailable**: `"plugin/unavailable"` = `'plugin/unavailable'`

### failed

> `readonly` **failed**: `"plugin/failed"` = `'plugin/failed'`

### badView

> `readonly` **badView**: `"plugin/bad-view"` = `'plugin/bad-view'`

`api.surfaces.setView` got something that isn't a list, tree, DOM, split, form, or diff view.

### badItems

> `readonly` **badItems**: `"plugin/bad-items"` = `'plugin/bad-items'`

`api.palette.setItems` got something that isn't a list of items.

### badMarks

> `readonly` **badMarks**: `"plugin/bad-marks"` = `'plugin/bad-marks'`

`api.editor.setMarks` got malformed marks or more than `MAX_MARKS`; the message says which.

### badTextStyles

> `readonly` **badTextStyles**: `"plugin/bad-text-styles"` = `'plugin/bad-text-styles'`

`api.editor.setTextStyles` got malformed styles or more than `MAX_TEXT_STYLES`; the message says which.

### badLineNotes

> `readonly` **badLineNotes**: `"plugin/bad-line-notes"` = `'plugin/bad-line-notes'`

`api.editor.setLineNotes` got malformed notes or more than `MAX_LINE_NOTES`; the message says which.

### unknownTool

> `readonly` **unknownTool**: `"plugin/unknown-tool"` = `'plugin/unknown-tool'`

`runTool` named a tool no live plugin declares.

### badResult

> `readonly` **badResult**: `"plugin/bad-result"` = `'plugin/bad-result'`

A tool handler returned something that isn't a `ToolResult`.

### badNotice

> `readonly` **badNotice**: `"plugin/bad-notice"` = `'plugin/bad-notice'`

`api.notify` got an empty or over-long message, or a malformed action (Story 9.20).
