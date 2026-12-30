# Interface: ResolvedProjectType

Defined in: [index.ts:4011](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4011)

A project type with everything it inherits applied, as the open project has it (FR-37).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:4012](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4012)

***

### name

> **name**: `string`

Defined in: [index.ts:4013](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4013)

***

### chain

> **chain**: `string`[]

Defined in: [index.ts:4015](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4015)

This type's ID first, then each parent it extends, nearest first.

***

### frontmatter

> **frontmatter**: [`FrontmatterField`](FrontmatterField.md)[]

Defined in: [index.ts:4017](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4017)

The parent's fields first, a child's field replacing a parent's of the same key.

***

### settings

> **settings**: `Record`\<`string`, [`SettingValue`](../type-aliases/SettingValue.md)\>

Defined in: [index.ts:4019](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4019)

The parent's defaults, overridden by the child's.

***

### homePanel?

> `optional` **homePanel?**: `string` \| `null`

Defined in: [index.ts:4024](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4024)

The home panel's surface ID, from the nearest type in the chain that names one, else null.
The host always sets it; it is optional only so a test double need not.

***

### templates?

> `optional` **templates?**: [`DocumentTemplate`](DocumentTemplate.md)[]

Defined in: [index.ts:4026](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4026)

The parent's templates, a child's of the same ID replacing them. Set by the host.

***

### folders?

> `optional` **folders?**: `string`[]

Defined in: [index.ts:4028](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4028)

Expected folders, the parent's merged with the child's. Set by the host.

***

### detect?

> `optional` **detect?**: [`ProjectTypeDetect`](ProjectTypeDetect.md) \| `null`

Defined in: [index.ts:4030](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4030)

The nearest detect rule in the chain (a child's replaces its parent's), else null.

***

### cards?

> `optional` **cards?**: [`ProjectTypeCards`](ProjectTypeCards.md)

Defined in: [index.ts:4032](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4032)

The card slots, folders, and label colors, merged per key down the chain. Set by the host.

***

### chatTranscripts?

> `optional` **chatTranscripts?**: [`ProjectTypeChatTranscripts`](ProjectTypeChatTranscripts.md) \| `null`

Defined in: [index.ts:4040](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4040)

How a saved chat becomes a document of this type, from the nearest type in the chain that
declares it, else null. Set by the host. Added in 0.59.0.

#### Example

```ts
const takesChats = api.workspace.projectType()?.chatTranscripts != null
```

***

### chatScope?

> `optional` **chatScope?**: [`ProjectTypeChatScope`](../type-aliases/ProjectTypeChatScope.md)

Defined in: [index.ts:4048](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4048)

The chat scope of the nearest type in the chain that declares one, else `'project'`. Set by
the host. Added in 0.104.0.

#### Example

```ts
const perDocument = api.workspace.projectType()?.chatScope === 'document'
```

***

### keepFromModels?

> `optional` **keepFromModels?**: [`ProjectTypeKeepRule`](ProjectTypeKeepRule.md)[]

Defined in: [index.ts:4055](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4055)

The keep-from-models rules of the whole chain, merged. Set by the host. Added in 0.66.0.

#### Example

```ts
const kept = (api.workspace.projectType()?.keepFromModels ?? []).length > 0
```
