# Variable: VOICE\_EDITS\_ERROR

> `const` **VOICE\_EDITS\_ERROR**: `object`

Defined in: [index.ts:7255](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L7255)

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
