# Interface: WidgetRefreshContext

Defined in: [index.ts:9188](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9188)

What a widget's refresh handler is told.

## Example

```ts
const context: WidgetRefreshContext = { document: 'notes/today.md' }
```

## Properties

### document

> **document**: `string` \| `null`

Defined in: [index.ts:9190](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L9190)

The open document's path for a `file` widget; null when none is open or the widget is a `project` one.
