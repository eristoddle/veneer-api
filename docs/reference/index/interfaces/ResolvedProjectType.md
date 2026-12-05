# Interface: ResolvedProjectType

Defined in: [index.ts:3565](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3565)

A project type with everything it inherits applied, as the open project has it (FR-37).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3566](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3566)

***

### name

> **name**: `string`

Defined in: [index.ts:3567](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3567)

***

### chain

> **chain**: `string`[]

Defined in: [index.ts:3569](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3569)

This type's ID first, then each parent it extends, nearest first.

***

### frontmatter

> **frontmatter**: [`FrontmatterField`](FrontmatterField.md)[]

Defined in: [index.ts:3571](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3571)

The parent's fields first, a child's field replacing a parent's of the same key.

***

### settings

> **settings**: `Record`\<`string`, [`SettingValue`](../type-aliases/SettingValue.md)\>

Defined in: [index.ts:3573](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3573)

The parent's defaults, overridden by the child's.

***

### homePanel?

> `optional` **homePanel?**: `string` \| `null`

Defined in: [index.ts:3578](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3578)

The home panel's surface ID, from the nearest type in the chain that names one, else null.
The host always sets it; it is optional only so a test double need not.

***

### templates?

> `optional` **templates?**: [`DocumentTemplate`](DocumentTemplate.md)[]

Defined in: [index.ts:3580](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3580)

The parent's templates, a child's of the same ID replacing them. Set by the host.

***

### folders?

> `optional` **folders?**: `string`[]

Defined in: [index.ts:3582](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3582)

Expected folders, the parent's merged with the child's. Set by the host.

***

### detect?

> `optional` **detect?**: [`ProjectTypeDetect`](ProjectTypeDetect.md) \| `null`

Defined in: [index.ts:3584](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3584)

The nearest detect rule in the chain (a child's replaces its parent's), else null.

***

### cards?

> `optional` **cards?**: [`ProjectTypeCards`](ProjectTypeCards.md)

Defined in: [index.ts:3586](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3586)

The card slots, folders, and label colors, merged per key down the chain. Set by the host.

***

### chatTranscripts?

> `optional` **chatTranscripts?**: [`ProjectTypeChatTranscripts`](ProjectTypeChatTranscripts.md) \| `null`

Defined in: [index.ts:3594](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3594)

How a saved chat becomes a document of this type, from the nearest type in the chain that
declares it, else null. Set by the host. Added in 0.59.0.

#### Example

```ts
const takesChats = api.workspace.projectType()?.chatTranscripts != null
```

***

### keepFromModels?

> `optional` **keepFromModels?**: [`ProjectTypeKeepRule`](ProjectTypeKeepRule.md)[]

Defined in: [index.ts:3601](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L3601)

The keep-from-models rules of the whole chain, merged. Set by the host. Added in 0.66.0.

#### Example

```ts
const kept = (api.workspace.projectType()?.keepFromModels ?? []).length > 0
```
