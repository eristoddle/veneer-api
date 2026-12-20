# Interface: WidgetRefreshContext

Defined in: [index.ts:9027](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9027)

What a widget's refresh handler is told.

## Example

```ts
const context: WidgetRefreshContext = { document: 'notes/today.md' }
```

## Properties

### document

> **document**: `string` \| `null`

Defined in: [index.ts:9029](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9029)

The open document's path for a `file` widget; null when none is open or the widget is a `project` one.
