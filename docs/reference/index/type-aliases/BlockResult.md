# Type Alias: BlockResult

> **BlockResult** = \{ `kind`: `"tokens"`; `tokens`: [`BlockTokenSpan`](../interfaces/BlockTokenSpan.md)[]; \} \| \{ `kind`: `"html"`; `html`: `string`; \} \| \{ `kind`: `"svg"`; `svg`: `string`; \} \| `null`

Defined in: [index.ts:2422](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L2422)

What a renderer returns for a block (AD-19, AD-4): `tokens` colors the block's real text, which
stays editable; `html` replaces the block with a picture while the cursor is outside it, and
the kernel sanitizes it (AD-16) so a plugin never touches the page's DOM; `svg` does the same
for a drawing, through `api.resources.sanitizeSvg`, which keeps the styling an SVG needs (its
`<style>` and `style`, ids) and drops anything that could load or run; `null` leaves the block
plain. Invalid spans are dropped.
