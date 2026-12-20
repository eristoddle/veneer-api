# Interface: ProjectListEntry

Defined in: [index.ts:9614](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L9614)

One project in the writer's list. A plugin sees the folder's name, never its path.

## Example

```ts
const entry: ProjectListEntry = { id: 'p1', name: 'Pepper', folderName: 'pepper-client', type: 'freelance/freelance-agency', typeTitle: 'Freelance (agency)', group: null, color: null, missing: false, isCurrent: true }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:9616](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L9616)

An opaque id, stable while the project stays in the list.

***

### name

> **name**: `string`

Defined in: [index.ts:9618](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L9618)

The project's own name when it has one in its project settings, else the folder's name.

***

### folderName

> **folderName**: `string`

Defined in: [index.ts:9620](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L9620)

The folder's own name (its last path part, never a path), so a list can show it beside a project name (0.98.0).

***

### type

> **type**: `string` \| `null`

Defined in: [index.ts:9622](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L9622)

The project type id from the project's own `.veneer/project.json`; null for a folder with none.

***

### typeTitle

> **typeTitle**: `string` \| `null`

Defined in: [index.ts:9624](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L9624)

The type's name when a plugin that is on offers it, else the id; null with no type.

***

### group

> **group**: `string` \| `null`

Defined in: [index.ts:9626](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L9626)

The writer's own group for the project; null when none.

***

### color

> **color**: `number` \| `null`

Defined in: [index.ts:9628](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L9628)

The writer's color, a card label color number 1 to 6; null when none.

***

### missing

> **missing**: `boolean`

Defined in: [index.ts:9630](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L9630)

True when the folder is gone.

***

### isCurrent

> **isCurrent**: `boolean`

Defined in: [index.ts:9632](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L9632)

True for the project open in this window.
