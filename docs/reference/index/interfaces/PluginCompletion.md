# Interface: PluginCompletion

Defined in: [index.ts:6163](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6163)

What a plugin asks the writer's model (FR-34). The provider is the writer's default, or the one
the writer set for the request's `role` in Settings (Epic 21); a plugin never names a provider.

## Properties

### messages

> **messages**: [`PluginMessage`](PluginMessage.md)[]

Defined in: [index.ts:6164](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6164)

***

### role?

> `optional` **role?**: [`ProviderRole`](../type-aliases/ProviderRole.md)

Defined in: [index.ts:6169](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6169)

What the request is for. The writer may give each role its own model, so a quick job can use
a cheap one; a role the writer left alone uses the default. Leave it out for the default.
