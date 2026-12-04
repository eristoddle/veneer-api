# Interface: WidgetContribution

Defined in: [index.ts:8368](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8368)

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

Defined in: [index.ts:8370](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8370)

`<pluginId>:<name>`.

***

### title

> **title**: `string`

Defined in: [index.ts:8372](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8372)

The card's title.

***

### scope

> **scope**: `"project"` \| `"file"`

Defined in: [index.ts:8374](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8374)

`project` widgets stack in the left Widgets panel, `file` widgets in the right one.

***

### refresh?

> `optional` **refresh?**: [`WidgetRefresh`](../type-aliases/WidgetRefresh.md)

Defined in: [index.ts:8376](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8376)

`open` (the default) refreshes when the panel opens; `{ minutes }` (5 to 1440) also on a timer while the window is open.

***

### projectType?

> `optional` **projectType?**: `string`[]

Defined in: [index.ts:8378](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8378)

Project types the widget shows in (any one of them); every project when left out.

***

### writes?

> `optional` **writes?**: `boolean`

Defined in: [index.ts:8380](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L8380)

True when the widget writes to the project; otherwise its writes reject `widget/read-only`. Shown on the trust ask.
