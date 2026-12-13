# Interface: WidgetRefreshContext

Defined in: [index.ts:8742](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8742)

What a widget's refresh handler is told.

## Example

```ts
const context: WidgetRefreshContext = { document: 'notes/today.md' }
```

## Properties

### document

> **document**: `string` \| `null`

Defined in: [index.ts:8744](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L8744)

The open document's path for a `file` widget; null when none is open or the widget is a `project` one.
