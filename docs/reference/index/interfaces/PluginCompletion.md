# Interface: PluginCompletion

Defined in: [index.ts:5933](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L5933)

What a plugin asks the writer's model (FR-34). The provider is the writer's default, or the one
the writer set for the request's `role` in Settings (Epic 21); a plugin never names a provider.

## Properties

### messages

> **messages**: [`PluginMessage`](PluginMessage.md)[]

Defined in: [index.ts:5934](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L5934)

***

### role?

> `optional` **role?**: [`ProviderRole`](../type-aliases/ProviderRole.md)

Defined in: [index.ts:5939](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L5939)

What the request is for. The writer may give each role its own model, so a quick job can use
a cheap one; a role the writer left alone uses the default. Leave it out for the default.
