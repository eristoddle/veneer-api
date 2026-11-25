# Interface: KeybindingSuggestion

Defined in: [index.ts:3256](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L3256)

A key a plugin suggests for one of its commands, tools, or surfaces (FR-27, AD-5). It binds
nothing: the writer accepts it in Settings, and only then does it go in `keybindings.json`.

## Properties

### command

> **command**: `string`

Defined in: [index.ts:3258](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L3258)

The ID of a command, tool, or surface this plugin declares.

***

### key

> **key**: `string`

Defined in: [index.ts:3260](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L3260)

An accelerator such as `CmdOrCtrl+Shift+K`.
