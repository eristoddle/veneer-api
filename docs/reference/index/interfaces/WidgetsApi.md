# Interface: WidgetsApi

Defined in: [index.ts:8527](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L8527)

The widget side of the API (Epic 90): hand the card its rows, answer a refresh, answer a
button, and say something changed. The kernel decides when to refresh; a widget keeps no timers.
Rows are `ViewItem`s only, never a `DomView`.

## Methods

### setView()

> **setView**(`id`, `rows`): `void`

Defined in: [index.ts:8536](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L8536)

Replaces the card's rows. A `DomView` or a malformed row throws `widget/bad-view`; an id the
manifest does not declare throws `widget/undeclared`.

#### Parameters

##### id

`string`

##### rows

[`ViewItem`](ViewItem.md)[]

#### Returns

`void`

#### Example

```ts
api.widgets.setView('slots:board', [{ id: 'h', label: 'Next 14 days', role: 'heading' }])
```

***

### onRefresh()

> **onRefresh**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:8547](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L8547)

Called when the kernel wants fresh rows: the panel opened, the writer pressed Refresh, a
`file` widget's document changed, or the widget's `minutes` passed. Returns a Disposable.

#### Parameters

##### id

`string`

##### handler

(`context`) => `void` \| `Promise`\<`void`\>

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.widgets.onRefresh('slots:board', async ({ document }) => {
  api.widgets.setView('slots:board', [{ id: 'd', label: document ?? 'No document' }])
})
```

***

### onAction()

> **onAction**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:8560](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L8560)

Called with the id of a button row the writer pressed on the card. Returns a Disposable.

#### Parameters

##### id

`string`

##### handler

(`actionId`) => `unknown`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.widgets.onAction('slots:board', (actionId) => {
  if (actionId === 'slots:open') api.widgets.setView('slots:board', [])
})
```

***

### notify()

> **notify**(`id`, `message`): `void`

Defined in: [index.ts:8570](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L8570)

Tells the writer one plain sentence changed: the kernel draws an in-app notice naming the
widget with a Show button, and puts a dot on the Widgets tab until the panel is opened. Shares
`NOTICE_LIMIT_PER_MINUTE` and drops the same message from the same widget within an hour.

#### Parameters

##### id

`string`

##### message

`string`

#### Returns

`void`

#### Example

```ts
api.widgets.notify('slots:board', 'Two posts are overdue.')
```
