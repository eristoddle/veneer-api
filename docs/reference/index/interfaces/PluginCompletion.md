# Interface: PluginCompletion

Defined in: [index.ts:6235](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6235)

What a plugin asks the writer's model (FR-34). The provider is the writer's default, or the one
the writer set for the request's `role` in Settings (Epic 21); a plugin never names a provider.

## Properties

### messages

> **messages**: [`PluginMessage`](PluginMessage.md)[]

Defined in: [index.ts:6236](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6236)

***

### role?

> `optional` **role?**: [`ProviderRole`](../type-aliases/ProviderRole.md)

Defined in: [index.ts:6241](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6241)

What the request is for. The writer may give each role its own model, so a quick job can use
a cheap one; a role the writer left alone uses the default. Leave it out for the default.
