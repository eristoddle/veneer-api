# Variable: WEB\_ERROR

> `const` **WEB\_ERROR**: `object`

Defined in: [index.ts:7185](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7185)

Why an `api.web` or `api.render` call was refused.

## Type Declaration

### undeclaredSite

> `readonly` **undeclaredSite**: `"web/undeclared-site"` = `'web/undeclared-site'`

The site is not one the plugin's manifest declares in `contributes.webSites`.

### undeclaredDomain

> `readonly` **undeclaredDomain**: `"web/undeclared-domain"` = `'web/undeclared-domain'`

The address is not on one of the site's declared domains (or is not https).

### failed

> `readonly` **failed**: `"web/failed"` = `'web/failed'`

The window could not be opened.
