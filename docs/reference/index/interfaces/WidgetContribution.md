# Interface: WidgetContribution

Defined in: [index.ts:8460](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8460)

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

Defined in: [index.ts:8462](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8462)

`<pluginId>:<name>`.

***

### title

> **title**: `string`

Defined in: [index.ts:8464](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8464)

The card's title.

***

### scope

> **scope**: `"project"` \| `"file"`

Defined in: [index.ts:8466](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8466)

`project` widgets stack in the left Widgets panel, `file` widgets in the right one.

***

### refresh?

> `optional` **refresh?**: [`WidgetRefresh`](../type-aliases/WidgetRefresh.md)

Defined in: [index.ts:8468](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8468)

`open` (the default) refreshes when the panel opens; `{ minutes }` (5 to 1440) also on a timer while the window is open.

***

### projectType?

> `optional` **projectType?**: `string`[]

Defined in: [index.ts:8470](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8470)

Project types the widget shows in (any one of them); every project when left out.

***

### writes?

> `optional` **writes?**: `boolean`

Defined in: [index.ts:8472](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L8472)

True when the widget writes to the project; otherwise its writes reject `widget/read-only`. Shown on the trust ask.
