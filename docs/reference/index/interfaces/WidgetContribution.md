# Interface: WidgetContribution

Defined in: [index.ts:9160](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L9160)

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

Defined in: [index.ts:9162](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L9162)

`<pluginId>:<name>`.

***

### title

> **title**: `string`

Defined in: [index.ts:9164](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L9164)

The card's title.

***

### scope

> **scope**: `"project"` \| `"file"`

Defined in: [index.ts:9166](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L9166)

`project` widgets stack in the left Widgets panel, `file` widgets in the right one.

***

### refresh?

> `optional` **refresh?**: [`WidgetRefresh`](../type-aliases/WidgetRefresh.md)

Defined in: [index.ts:9168](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L9168)

`open` (the default) refreshes when the panel opens; `{ minutes }` (5 to 1440) also on a timer while the window is open.

***

### projectType?

> `optional` **projectType?**: `string`[]

Defined in: [index.ts:9170](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L9170)

Project types the widget shows in (any one of them); every project when left out.

***

### writes?

> `optional` **writes?**: `boolean`

Defined in: [index.ts:9172](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L9172)

True when the widget writes to the project; otherwise its writes reject `widget/read-only`. Shown on the trust ask.
