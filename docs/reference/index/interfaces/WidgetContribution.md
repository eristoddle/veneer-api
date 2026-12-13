# Interface: WidgetContribution

Defined in: [index.ts:8721](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8721)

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

Defined in: [index.ts:8723](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8723)

`<pluginId>:<name>`.

***

### title

> **title**: `string`

Defined in: [index.ts:8725](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8725)

The card's title.

***

### scope

> **scope**: `"project"` \| `"file"`

Defined in: [index.ts:8727](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8727)

`project` widgets stack in the left Widgets panel, `file` widgets in the right one.

***

### refresh?

> `optional` **refresh?**: [`WidgetRefresh`](../type-aliases/WidgetRefresh.md)

Defined in: [index.ts:8729](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8729)

`open` (the default) refreshes when the panel opens; `{ minutes }` (5 to 1440) also on a timer while the window is open.

***

### projectType?

> `optional` **projectType?**: `string`[]

Defined in: [index.ts:8731](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8731)

Project types the widget shows in (any one of them); every project when left out.

***

### writes?

> `optional` **writes?**: `boolean`

Defined in: [index.ts:8733](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8733)

True when the widget writes to the project; otherwise its writes reject `widget/read-only`. Shown on the trust ask.
