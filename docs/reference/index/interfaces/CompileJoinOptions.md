# Interface: CompileJoinOptions

Defined in: [index.ts:778](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L778)

What `api.compile.join` gathers. Give `folders`, `files`, or both (folders first). Added in 0.71.0.

## Properties

### folders?

> `optional` **folders?**: `string`[]

Defined in: [index.ts:785](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L785)

Project folders to join, each in the order the Files panel shows (a manual order, else by
name), never by file name alone. A folder's own documents are the book's sections (each
document is a chapter); a subfolder inside it is a section too, holding its documents and then
its own subfolders.

***

### files?

> `optional` **files?**: `string`[]

Defined in: [index.ts:787](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L787)

Documents to join, in this order, each a section of its own. Added after `folders`.

***

### order?

> `optional` **order?**: `"files-panel"`

Defined in: [index.ts:789](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L789)

Only `files-panel` exists: the order the Files panel shows. The default.

***

### headings?

> `optional` **headings?**: `"sections"` \| `"none"`

Defined in: [index.ts:795](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L795)

`sections` (the default) puts a `#` heading before each folder section and each loose
document (the folder's name, or the document's front matter `title`, else its file name).
`none` adds no headings: a document brings its own.

***

### stripFrontmatter?

> `optional` **stripFrontmatter?**: `boolean`

Defined in: [index.ts:797](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L797)

Drop each document's front matter (the default).

***

### separator?

> `optional` **separator?**: `string`

Defined in: [index.ts:802](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L802)

Put this line between the documents of one folder section, on a line of its own (a scene
break such as `* * *`). Empty (the default) just leaves a blank line.

***

### include?

> `optional` **include?**: (`path`) => `boolean`

Defined in: [index.ts:804](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L804)

Leave a document out when this returns false.

#### Parameters

##### path

`string`

#### Returns

`boolean`
