# Changelog

## 1.0.0 (2026-11-30)
- First Firefox release, ported from [netnis22work/clickup-declutter](https://github.com/netnis22work/clickup-declutter) 1.0.0. It has the same hide rules, popup, presets, rule health, sharing, element picker and Alt+Shift+D toggle.
- Firefox MV3: uses a background event page instead of a service worker, the `browser.*` promise API, and a fixed add-on ID so `storage.sync` works. The manifest declares no data collection.
- New: the popup notices when site access to app.clickup.com has been revoked and offers a one-click **Allow**.
- New: the panel opens in a full tab with the ↗ button, and it's also the options page in `about:addons`. Export to file and Load file hand off to that tab, because Firefox closes popups when a file dialog opens.
- On/off shortcut: the Settings row opens Firefox's shortcut manager.
- Requires Firefox 140 (the current ESR) or later, the first version that supports the manifest's `data_collection_permissions` declaration.
- Toggle switches are drawn without `::after` on inputs, so they render correctly in Firefox.
