# Variable: VOICE\_EDITS\_ERROR

> `const` **VOICE\_EDITS\_ERROR**: `object`

Defined in: [index.ts:6856](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6856)

Error codes for `api.voiceEdits` (Epic 112, 0.97.0).

## Type Declaration

### undeclared

> `readonly` **undeclared**: `"voice-edits/undeclared"` = `'voice-edits/undeclared'`

The manifest does not say `needs: ["voiceEdits"]`.

### noProject

> `readonly` **noProject**: `"voice-edits/no-project"` = `'voice-edits/no-project'`

No project folder is open, so no edits are kept.

### invalid

> `readonly` **invalid**: `"voice-edits/invalid"` = `'voice-edits/invalid'`

A voice id or option that is not allowed.
