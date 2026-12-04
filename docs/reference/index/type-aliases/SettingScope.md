# Type Alias: SettingScope

> **SettingScope** = `"user"` \| `"project"` \| `"both"`

Defined in: [index.ts:2312](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L2312)

Where a setting can be set (FR-26): `user` in `userData/settings.json`, `project` in the open
project's `.veneer/config.json`, `both` in either, the project value winning.
