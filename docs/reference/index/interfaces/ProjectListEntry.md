# Interface: ProjectListEntry

Defined in: [index.ts:9935](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9935)

One project in the writer's list. A plugin sees the folder's name, never its path.

## Example

```ts
const entry: ProjectListEntry = { id: 'p1', name: 'Pepper', folderName: 'pepper-client', type: 'freelance/freelance-agency', typeTitle: 'Freelance (agency)', group: null, color: null, missing: false, isCurrent: true }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:9937](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9937)

An opaque id, stable while the project stays in the list.

***

### name

> **name**: `string`

Defined in: [index.ts:9939](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9939)

The project's own name when it has one in its project settings, else the folder's name.

***

### folderName

> **folderName**: `string`

Defined in: [index.ts:9941](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9941)

The folder's own name (its last path part, never a path), so a list can show it beside a project name (0.98.0).

***

### type

> **type**: `string` \| `null`

Defined in: [index.ts:9943](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9943)

The project type id from the project's own `.veneer/project.json`; null for a folder with none.

***

### typeTitle

> **typeTitle**: `string` \| `null`

Defined in: [index.ts:9945](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9945)

The type's name when a plugin that is on offers it, else the id; null with no type.

***

### group

> **group**: `string` \| `null`

Defined in: [index.ts:9947](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9947)

The writer's own group for the project; null when none.

***

### color

> **color**: `number` \| `null`

Defined in: [index.ts:9949](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9949)

The writer's color, a card label color number 1 to 6; null when none.

***

### missing

> **missing**: `boolean`

Defined in: [index.ts:9951](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9951)

True when the folder is gone.

***

### isCurrent

> **isCurrent**: `boolean`

Defined in: [index.ts:9953](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9953)

True for the project open in this window.
