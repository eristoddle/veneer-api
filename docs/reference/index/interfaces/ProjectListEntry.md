# Interface: ProjectListEntry

Defined in: [index.ts:9084](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9084)

One project in the writer's list. A plugin sees the folder's name, never its path.

## Example

```ts
const entry: ProjectListEntry = { id: 'p1', name: 'Pepper', type: 'freelance/freelance-agency', typeTitle: 'Freelance (agency)', group: null, color: null, missing: false, isCurrent: true }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:9086](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9086)

An opaque id, stable while the project stays in the list.

***

### name

> **name**: `string`

Defined in: [index.ts:9088](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9088)

The project's own name when it has one in its project settings, else the folder's name.

***

### type

> **type**: `string` \| `null`

Defined in: [index.ts:9090](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9090)

The project type id from the project's own `.veneer/project.json`; null for a folder with none.

***

### typeTitle

> **typeTitle**: `string` \| `null`

Defined in: [index.ts:9092](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9092)

The type's name when a plugin that is on offers it, else the id; null with no type.

***

### group

> **group**: `string` \| `null`

Defined in: [index.ts:9094](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9094)

The writer's own group for the project; null when none.

***

### color

> **color**: `number` \| `null`

Defined in: [index.ts:9096](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9096)

The writer's color, a card label color number 1 to 6; null when none.

***

### missing

> **missing**: `boolean`

Defined in: [index.ts:9098](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9098)

True when the folder is gone.

***

### isCurrent

> **isCurrent**: `boolean`

Defined in: [index.ts:9100](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L9100)

True for the project open in this window.
