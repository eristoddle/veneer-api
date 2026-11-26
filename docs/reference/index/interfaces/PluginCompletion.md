# Interface: PluginCompletion

Defined in: [index.ts:5739](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5739)

What a plugin asks the writer's model (FR-34). The provider is the writer's default, or the one
the writer set for the request's `role` in Settings (Epic 21); a plugin never names a provider.

## Properties

### messages

> **messages**: [`PluginMessage`](PluginMessage.md)[]

Defined in: [index.ts:5740](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5740)

***

### role?

> `optional` **role?**: [`ProviderRole`](../type-aliases/ProviderRole.md)

Defined in: [index.ts:5745](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L5745)

What the request is for. The writer may give each role its own model, so a quick job can use
a cheap one; a role the writer left alone uses the default. Leave it out for the default.
