# Type Alias: RenameParticipant

> **RenameParticipant** = (`rename`) => `unknown`

Defined in: [index.ts:243](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L243)

A rename participant (FR-10, AD-17): called once per rename or move, after the kernel
rewrote relative markdown links and image embeds, with the old and new API paths. A plugin
with another link syntax (wikilinks, say) rewrites its own through `api.vault.process`.

## Parameters

### rename

[`VaultRename`](../interfaces/VaultRename.md)

## Returns

`unknown`
