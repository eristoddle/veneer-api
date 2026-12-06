# Type Alias: SurfaceSide

> **SurfaceSide** = `"left"` \| `"right"` \| `"modal"` \| `"page"`

Defined in: [index.ts:2449](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2449)

Where a surface lives: a side panel, or `modal`, a large surface centered over the dimmed
page, summoned and dismissed like Settings (Story 9.22), or `page`, a full-size surface over
the editor area with the open document waiting underneath (Story 87.1). Only one page shows at
a time; Esc, its Close button, `surfaces.close`, a document opening, or a project switch takes
the writer back to the text.
