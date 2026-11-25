# Interface: SplitView

Defined in: [index.ts:2776](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2776)

Two panes (Story 9.22): a list or tree on the left and any detail on the right, for a tool
that is a list plus a detail (characters and a character's form). Row opens in the list
reach `onOpen`, and the plugin sets a new view with the new detail. Keyboard focus and
filtering belong to the list. Drawn in a modal surface; a side panel draws the list only.

## Properties

### kind

> **kind**: `"split"`

Defined in: [index.ts:2777](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2777)

***

### list

> **list**: [`ItemsView`](ItemsView.md)

Defined in: [index.ts:2778](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2778)

***

### detail

> **detail**: [`ItemsView`](ItemsView.md) \| [`DomView`](DomView.md) \| [`FormView`](FormView.md) \| [`DiffView`](DiffView.md) \| [`ReadView`](ReadView.md)

Defined in: [index.ts:2779](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L2779)
