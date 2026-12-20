# Type Alias: SurfaceSide

> **SurfaceSide** = `"left"` \| `"right"` \| `"modal"` \| `"page"`

Defined in: [index.ts:2455](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L2455)

Where a surface lives: a side panel, or `modal`, a large surface centered over the dimmed
page, summoned and dismissed like Settings (Story 9.22), or `page`, a full-size surface over
the editor area with the open document waiting underneath (Story 87.1). Only one page shows at
a time; Esc, its Close button, `surfaces.close`, a document opening, or a project switch takes
the writer back to the text.
