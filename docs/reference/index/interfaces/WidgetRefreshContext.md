# Interface: WidgetRefreshContext

Defined in: index.ts:8199

What a widget's refresh handler is told.

## Example

```ts
const context: WidgetRefreshContext = { document: 'notes/today.md' }
```

## Properties

### document

> **document**: `string` \| `null`

Defined in: index.ts:8201

The open document's path for a `file` widget; null when none is open or the widget is a `project` one.
