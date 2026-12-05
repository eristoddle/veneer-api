# Interface: WidgetsApi

Defined in: [index.ts:8399](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8399)

The widget side of the API (Epic 90): hand the card its rows, answer a refresh, answer a
button, and say something changed. The kernel decides when to refresh; a widget keeps no timers.
Rows are `ViewItem`s only, never a `DomView`.

## Methods

### setView()

> **setView**(`id`, `rows`): `void`

Defined in: [index.ts:8408](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8408)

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

Defined in: [index.ts:8419](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8419)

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

Defined in: [index.ts:8432](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8432)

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

Defined in: [index.ts:8442](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L8442)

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
