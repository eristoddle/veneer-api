# Interface: WidgetContribution

Defined in: [index.ts:8391](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L8391)

One widget: a card of rows in the Widgets panel, drawn by the kernel (AD-4). The package that
declares it declares only this entry. Added in 0.88.0.

## Example

```ts
// manifest.json: { "id": "slots", "contributes": { "widgets": [{ "id": "slots:board", "title": "Slots", "scope": "project" }] } }
const widget: WidgetContribution = { id: 'slots:board', title: 'Slots', scope: 'project', refresh: { minutes: 60 } }
```

## Properties

### id

> **id**: `string`

Defined in: [index.ts:8393](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L8393)

`<pluginId>:<name>`.

***

### title

> **title**: `string`

Defined in: [index.ts:8395](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L8395)

The card's title.

***

### scope

> **scope**: `"project"` \| `"file"`

Defined in: [index.ts:8397](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L8397)

`project` widgets stack in the left Widgets panel, `file` widgets in the right one.

***

### refresh?

> `optional` **refresh?**: [`WidgetRefresh`](../type-aliases/WidgetRefresh.md)

Defined in: [index.ts:8399](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L8399)

`open` (the default) refreshes when the panel opens; `{ minutes }` (5 to 1440) also on a timer while the window is open.

***

### projectType?

> `optional` **projectType?**: `string`[]

Defined in: [index.ts:8401](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L8401)

Project types the widget shows in (any one of them); every project when left out.

***

### writes?

> `optional` **writes?**: `boolean`

Defined in: [index.ts:8403](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L8403)

True when the widget writes to the project; otherwise its writes reject `widget/read-only`. Shown on the trust ask.
