# Interface: ResolvedProjectType

Defined in: [index.ts:3601](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3601)

A project type with everything it inherits applied, as the open project has it (FR-37).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3602](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3602)

***

### name

> **name**: `string`

Defined in: [index.ts:3603](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3603)

***

### chain

> **chain**: `string`[]

Defined in: [index.ts:3605](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3605)

This type's ID first, then each parent it extends, nearest first.

***

### frontmatter

> **frontmatter**: [`FrontmatterField`](FrontmatterField.md)[]

Defined in: [index.ts:3607](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3607)

The parent's fields first, a child's field replacing a parent's of the same key.

***

### settings

> **settings**: `Record`\<`string`, [`SettingValue`](../type-aliases/SettingValue.md)\>

Defined in: [index.ts:3609](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3609)

The parent's defaults, overridden by the child's.

***

### homePanel?

> `optional` **homePanel?**: `string` \| `null`

Defined in: [index.ts:3614](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3614)

The home panel's surface ID, from the nearest type in the chain that names one, else null.
The host always sets it; it is optional only so a test double need not.

***

### templates?

> `optional` **templates?**: [`DocumentTemplate`](DocumentTemplate.md)[]

Defined in: [index.ts:3616](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3616)

The parent's templates, a child's of the same ID replacing them. Set by the host.

***

### folders?

> `optional` **folders?**: `string`[]

Defined in: [index.ts:3618](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3618)

Expected folders, the parent's merged with the child's. Set by the host.

***

### detect?

> `optional` **detect?**: [`ProjectTypeDetect`](ProjectTypeDetect.md) \| `null`

Defined in: [index.ts:3620](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3620)

The nearest detect rule in the chain (a child's replaces its parent's), else null.

***

### cards?

> `optional` **cards?**: [`ProjectTypeCards`](ProjectTypeCards.md)

Defined in: [index.ts:3622](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3622)

The card slots, folders, and label colors, merged per key down the chain. Set by the host.

***

### chatTranscripts?

> `optional` **chatTranscripts?**: [`ProjectTypeChatTranscripts`](ProjectTypeChatTranscripts.md) \| `null`

Defined in: [index.ts:3630](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3630)

How a saved chat becomes a document of this type, from the nearest type in the chain that
declares it, else null. Set by the host. Added in 0.59.0.

#### Example

```ts
const takesChats = api.workspace.projectType()?.chatTranscripts != null
```

***

### keepFromModels?

> `optional` **keepFromModels?**: [`ProjectTypeKeepRule`](ProjectTypeKeepRule.md)[]

Defined in: [index.ts:3637](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L3637)

The keep-from-models rules of the whole chain, merged. Set by the host. Added in 0.66.0.

#### Example

```ts
const kept = (api.workspace.projectType()?.keepFromModels ?? []).length > 0
```
