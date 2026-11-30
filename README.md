# Declutter for ClickUp (Firefox)

A Firefox add-on that hides ClickUp's AI entry points, Chat/Channels/DMs, "What's new" popups, upgrade nags and unused rail items. You can toggle every item, and **Pick element** hides anything else in two clicks.

This is a Firefox port of [netnis22work/clickup-declutter](https://github.com/netnis22work/clickup-declutter) (MIT). The hide rules and UI are the same. The changes are only the ones Firefox needs (see [Differences from the Chrome version](#differences-from-the-chrome-version)).

![Before and after](store/screenshot-1-before-after.png)

- **Fast:** rules are applied as CSS before ClickUp renders, so hidden items never flash on screen.
- **Safe:** it only changes how the page looks. Nothing in your workspace is changed or deleted.
- **Private:** no data collection, no network requests, no remote code. See [PRIVACY.md](PRIVACY.md).
- **Small:** it uses only the `storage` permission, runs only on `app.clickup.com`, and has no dependencies.

## Install
**From addons.mozilla.org:** _coming soon_

**From a release zip (needs Firefox Developer Edition, Nightly or ESR to stay installed):**
1. Download `declutter-for-clickup-<version>.zip` from [Releases](https://github.com/unstablenet/clickup-declutter/releases).
2. In `about:config`, set `xpinstall.signatures.required` to `false`. Regular Firefox only accepts signed add-ons.
3. Open `about:addons`, click ⚙ → **Install Add-on From File…**, and pick the zip.

**For testing (any Firefox, removed on restart):**
1. `git clone` this repo.
2. Open `about:debugging#/runtime/this-firefox` and click **Load Temporary Add-on…**.
3. Select `manifest.json` in the repo folder.
4. Reload your ClickUp tab.

> If the popup says Declutter isn't allowed on app.clickup.com, click **Allow**. Firefox lets you switch off an add-on's site access in `about:addons` → Declutter → **Permissions**, and nothing is hidden while it's off.

## Use
- Click the toolbar icon to toggle items by group. Changes apply instantly.
- **Pick element**: hover over anything, use ↑/↓ to select the parent or child, then click or press Enter to hide it. Esc cancels. A "Hidden · Undo" toast lets you take it back. Picked items get a readable name (click it to rename), and × shows one again.
- **Alt+Shift+D** turns Declutter on or off, which helps when someone asks "where's button X?". To change it, open `about:addons` → ⚙ → **Manage Extension Shortcuts**.
- The popup follows your ClickUp look: light or dark mode and your workspace theme color.
- The ↗ button opens the same panel in a full tab. It's also the add-on's options page in `about:addons`.

**Settings (gear icon):**
- **Presets:** Recommended, Focus (also hides Docs, Dashboards, Goals and Timesheets), and Light touch (only popups and nags).
- **Rule health:** if a ClickUp update breaks a rule, the gear gets a dot and the rule appears with **Report** (opens a prefilled GitHub issue) and **Ignore**.
- **Share settings:** Copy, Export to file and Import let a team use the same setup. Nothing is uploaded.
- **Reset** back to defaults.

## What gets hidden
| Group | Hidden by default | Optional |
| --- | --- | --- |
| AI | AI rail item, Brain² button, AI icon in search, "New" AI row, Skills, Artifacts, AI Chats, AI automation buttons | AI shimmer text / at-location bar |
| In tasks | "Ask Brain about this task" card, Ask Brain² in comments, AI editor-toolbar buttons, AI subtask suggestions, AI activity summary, AI entries in the `/` menu | |
| Chat | Chat rail item, Channels, Direct Messages, Replies, Posts, "Add Channel" chip | |
| Sidebar | Meetings | Inbox, Assigned Comments |
| Left rail | Planner, Teams, Whiteboards, Forms, Clips, Install, Upgrade | Goals, Timesheets, Dashboards, Docs, Invite |
| Top bar | SyncUp, record clip, talk to text, notepad | Reminder, Docs |
| Popups | "What's new" cards and tours, upgrade/automation banners, banner popups | |

## Differences from the Chrome version
| | Chrome original | This port |
| --- | --- | --- |
| Background | MV3 service worker | MV3 event page (`background.scripts`) |
| API | `chrome.*` with callbacks | `browser.*` with promises |
| Add-on ID | n/a | `clickup-declutter@unstablenet` (needed for `storage.sync` and AMO) |
| Site access | Always granted | Firefox lets users revoke it, so the popup checks and shows an **Allow** button |
| File import/export | In the popup | Firefox closes a popup when a file dialog opens, so these buttons hand off to the full-tab version |
| Shortcut settings | Opens `chrome://extensions/shortcuts` | Uses `commands.openShortcutSettings()` on Firefox 137+, or explains the `about:addons` path on older versions |
| Toggle switches | Knob drawn with `::after` | Knob drawn with a background gradient, because Firefox doesn't render `::after` on `<input>` |
| Minimum version | Chrome 105 | Firefox 128 (`:has()`, `color-mix()` and host permissions granted at install) |

## When ClickUp changes its UI
Selectors live in [`rules.js`](rules.js), one line per item. The add-on notices when a rule stops finding its element and flags it in Settings. Fix that line (PRs welcome) or re-pick the element.

## Development
- No build step. Edit the files, then click **Reload** on the add-on in `about:debugging`.
- Or, with Node: `npx web-ext run` starts a fresh Firefox profile with the add-on loaded and reloads it on save.
- `npx web-ext lint` runs Mozilla's AMO linter.
- `scripts/package.sh` builds the AMO upload zip in `dist/`.
- Pushing a `vX.Y.Z` tag that matches the manifest version lints, builds the zip and attaches it to a GitHub release.

## Security
See [SECURITY.md](SECURITY.md) for how to report a vulnerability.

## License
[MIT](LICENSE). Firefox port © Alex Bogias. The original Chrome extension is © netnis22work.

_Declutter for ClickUp is an independent project and is not affiliated with, endorsed by, or sponsored by ClickUp. "ClickUp" is a trademark of its respective owner. Screenshots come from the original Chrome version and use a demo workspace with made-up data._
