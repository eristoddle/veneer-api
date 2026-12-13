# Interface: ProjectListEntry

Defined in: [index.ts:9450](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9450)

One project in the writer's list. A plugin sees the folder's name, never its path.

## Example

```ts
const entry: ProjectListEntry = { id: 'p1', name: 'Pepper', folderName: 'pepper-client', type: 'freelance/freelance-agency', typeTitle: 'Freelance (agency)', group: null, color: null, missing: false, isCurrent: true }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:9452](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9452)

An opaque id, stable while the project stays in the list.

***

### name

> **name**: `string`

Defined in: [index.ts:9454](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9454)

The project's own name when it has one in its project settings, else the folder's name.

***

### folderName

> **folderName**: `string`

Defined in: [index.ts:9456](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9456)

The folder's own name (its last path part, never a path), so a list can show it beside a project name (0.98.0).

***

### type

> **type**: `string` \| `null`

Defined in: [index.ts:9458](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9458)

The project type id from the project's own `.veneer/project.json`; null for a folder with none.

***

### typeTitle

> **typeTitle**: `string` \| `null`

Defined in: [index.ts:9460](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9460)

The type's name when a plugin that is on offers it, else the id; null with no type.

***

### group

> **group**: `string` \| `null`

Defined in: [index.ts:9462](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9462)

The writer's own group for the project; null when none.

***

### color

> **color**: `number` \| `null`

Defined in: [index.ts:9464](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9464)

The writer's color, a card label color number 1 to 6; null when none.

***

### missing

> **missing**: `boolean`

Defined in: [index.ts:9466](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9466)

True when the folder is gone.

***

### isCurrent

> **isCurrent**: `boolean`

Defined in: [index.ts:9468](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9468)

True for the project open in this window.
