# Interface: ResolvedProjectType

Defined in: [index.ts:3771](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3771)

A project type with everything it inherits applied, as the open project has it (FR-37).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3772](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3772)

***

### name

> **name**: `string`

Defined in: [index.ts:3773](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3773)

***

### chain

> **chain**: `string`[]

Defined in: [index.ts:3775](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3775)

This type's ID first, then each parent it extends, nearest first.

***

### frontmatter

> **frontmatter**: [`FrontmatterField`](FrontmatterField.md)[]

Defined in: [index.ts:3777](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3777)

The parent's fields first, a child's field replacing a parent's of the same key.

***

### settings

> **settings**: `Record`\<`string`, [`SettingValue`](../type-aliases/SettingValue.md)\>

Defined in: [index.ts:3779](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3779)

The parent's defaults, overridden by the child's.

***

### homePanel?

> `optional` **homePanel?**: `string` \| `null`

Defined in: [index.ts:3784](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3784)

The home panel's surface ID, from the nearest type in the chain that names one, else null.
The host always sets it; it is optional only so a test double need not.

***

### templates?

> `optional` **templates?**: [`DocumentTemplate`](DocumentTemplate.md)[]

Defined in: [index.ts:3786](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3786)

The parent's templates, a child's of the same ID replacing them. Set by the host.

***

### folders?

> `optional` **folders?**: `string`[]

Defined in: [index.ts:3788](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3788)

Expected folders, the parent's merged with the child's. Set by the host.

***

### detect?

> `optional` **detect?**: [`ProjectTypeDetect`](ProjectTypeDetect.md) \| `null`

Defined in: [index.ts:3790](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3790)

The nearest detect rule in the chain (a child's replaces its parent's), else null.

***

### cards?

> `optional` **cards?**: [`ProjectTypeCards`](ProjectTypeCards.md)

Defined in: [index.ts:3792](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3792)

The card slots, folders, and label colors, merged per key down the chain. Set by the host.

***

### chatTranscripts?

> `optional` **chatTranscripts?**: [`ProjectTypeChatTranscripts`](ProjectTypeChatTranscripts.md) \| `null`

Defined in: [index.ts:3800](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3800)

How a saved chat becomes a document of this type, from the nearest type in the chain that
declares it, else null. Set by the host. Added in 0.59.0.

#### Example

```ts
const takesChats = api.workspace.projectType()?.chatTranscripts != null
```

***

### chatScope?

> `optional` **chatScope?**: [`ProjectTypeChatScope`](../type-aliases/ProjectTypeChatScope.md)

Defined in: [index.ts:3808](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3808)

The chat scope of the nearest type in the chain that declares one, else `'project'`. Set by
the host. Added in 0.104.0.

#### Example

```ts
const perDocument = api.workspace.projectType()?.chatScope === 'document'
```

***

### keepFromModels?

> `optional` **keepFromModels?**: [`ProjectTypeKeepRule`](ProjectTypeKeepRule.md)[]

Defined in: [index.ts:3815](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3815)

The keep-from-models rules of the whole chain, merged. Set by the host. Added in 0.66.0.

#### Example

```ts
const kept = (api.workspace.projectType()?.keepFromModels ?? []).length > 0
```
