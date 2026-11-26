# Type Alias: SurfaceSide

> **SurfaceSide** = `"left"` \| `"right"` \| `"modal"` \| `"page"`

Defined in: [index.ts:2369](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L2369)

Where a surface lives: a side panel, or `modal`, a large surface centered over the dimmed
page, summoned and dismissed like Settings (Story 9.22), or `page`, a full-size surface over
the editor area with the open document waiting underneath (Story 87.1). Only one page shows at
a time; Esc, its Close button, `surfaces.close`, a document opening, or a project switch takes
the writer back to the text.
