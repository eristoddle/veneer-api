# Interface: ProjectListEntry

Defined in: [index.ts:9459](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9459)

One project in the writer's list. A plugin sees the folder's name, never its path.

## Example

```ts
const entry: ProjectListEntry = { id: 'p1', name: 'Pepper', folderName: 'pepper-client', type: 'freelance/freelance-agency', typeTitle: 'Freelance (agency)', group: null, color: null, missing: false, isCurrent: true }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:9461](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9461)

An opaque id, stable while the project stays in the list.

***

### name

> **name**: `string`

Defined in: [index.ts:9463](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9463)

The project's own name when it has one in its project settings, else the folder's name.

***

### folderName

> **folderName**: `string`

Defined in: [index.ts:9465](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9465)

The folder's own name (its last path part, never a path), so a list can show it beside a project name (0.98.0).

***

### type

> **type**: `string` \| `null`

Defined in: [index.ts:9467](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9467)

The project type id from the project's own `.veneer/project.json`; null for a folder with none.

***

### typeTitle

> **typeTitle**: `string` \| `null`

Defined in: [index.ts:9469](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9469)

The type's name when a plugin that is on offers it, else the id; null with no type.

***

### group

> **group**: `string` \| `null`

Defined in: [index.ts:9471](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9471)

The writer's own group for the project; null when none.

***

### color

> **color**: `number` \| `null`

Defined in: [index.ts:9473](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9473)

The writer's color, a card label color number 1 to 6; null when none.

***

### missing

> **missing**: `boolean`

Defined in: [index.ts:9475](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9475)

True when the folder is gone.

***

### isCurrent

> **isCurrent**: `boolean`

Defined in: [index.ts:9477](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9477)

True for the project open in this window.
