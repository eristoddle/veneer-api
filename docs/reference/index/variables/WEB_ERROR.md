# Variable: WEB\_ERROR

> `const` **WEB\_ERROR**: `object`

Defined in: [index.ts:7897](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7897)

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
