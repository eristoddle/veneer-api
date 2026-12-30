# Interface: CompileDocxOptions

Defined in: [index.ts:832](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L832)

Options for `api.compile.toDocx`. Added in 0.71.0.

## Properties

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:834](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L834)

The document's title in Word's properties. Left out, none is written.

***

### separator?

> `optional` **separator?**: `string`

Defined in: [index.ts:836](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L836)

A line that is exactly this becomes a centered scene break instead of reading as a list item.

***

### tracked?

> `optional` **tracked?**: `object`

Defined in: [index.ts:845](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L845)

Word tracked changes (0.109.0): the text is `markdown` as it is now, and `base` is the earlier
version it is compared with. Every word only in `markdown` is written as a tracked insertion
(`w:ins`) and every word only in `base` as a tracked deletion (`w:del`), by `author` on `date`
(an ISO time; left out, now), so an editor in Word accepts or rejects each one. To leave a
change out of the tracking (one the writer settled), apply it to `base`. A front matter block
is left out of both texts. Code blocks and scene breaks carry no tracking.

#### base

> **base**: `string`

#### author

> **author**: `string`

#### date?

> `optional` **date?**: `string`
