# Variable: VOICE\_EDITS\_ERROR

> `const` **VOICE\_EDITS\_ERROR**: `object`

Defined in: [index.ts:7256](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7256)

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
