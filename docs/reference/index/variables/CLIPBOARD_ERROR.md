# Variable: CLIPBOARD\_ERROR

> `const` **CLIPBOARD\_ERROR**: `object`

Defined in: [index.ts:4811](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4811)

Why an `api.clipboard` call was refused.

## Type Declaration

### invalid

> `readonly` **invalid**: `"clipboard/invalid"` = `'clipboard/invalid'`

The text or HTML is not a string, or is over `MAX_CLIPBOARD_BYTES`.

### badImage

> `readonly` **badImage**: `"clipboard/bad-image"` = `'clipboard/bad-image'`

`writeImage` was given a path that is not an image inside the open project.

### failed

> `readonly` **failed**: `"clipboard/failed"` = `'clipboard/failed'`

The system clipboard could not be read or written.
