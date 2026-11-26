# Interface: SplitView

Defined in: [index.ts:2786](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L2786)

Two panes (Story 9.22): a list or tree on the left and any detail on the right, for a tool
that is a list plus a detail (characters and a character's form). Row opens in the list
reach `onOpen`, and the plugin sets a new view with the new detail. Keyboard focus and
filtering belong to the list. Drawn in a modal surface; a side panel draws the list only.

## Properties

### kind

> **kind**: `"split"`

Defined in: [index.ts:2787](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L2787)

***

### list

> **list**: [`ItemsView`](ItemsView.md)

Defined in: [index.ts:2788](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L2788)

***

### detail

> **detail**: [`ItemsView`](ItemsView.md) \| [`DomView`](DomView.md) \| [`FormView`](FormView.md) \| [`DiffView`](DiffView.md) \| [`ReadView`](ReadView.md)

Defined in: [index.ts:2789](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L2789)
