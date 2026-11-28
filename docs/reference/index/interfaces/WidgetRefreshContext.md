# Interface: WidgetRefreshContext

Defined in: [index.ts:8209](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L8209)

What a widget's refresh handler is told.

## Example

```ts
const context: WidgetRefreshContext = { document: 'notes/today.md' }
```

## Properties

### document

> **document**: `string` \| `null`

Defined in: [index.ts:8211](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L8211)

The open document's path for a `file` widget; null when none is open or the widget is a `project` one.
