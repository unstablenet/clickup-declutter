# Privacy Policy: Declutter for ClickUp (Firefox)

_Last updated: November 30, 2026_

Declutter for ClickUp ("the add-on") hides parts of the ClickUp web app's interface. This policy explains what the add-on does and does not do with your data.

## Short version
The add-on **does not collect, transmit, sell, or share any personal or usage data.** It has no servers, no analytics, no tracking, and no third-party code. Its manifest declares `data_collection_permissions: none`.

## What the add-on accesses
- **ClickUp pages (`https://app.clickup.com/*`).** The add-on injects CSS and a small script that hides interface elements. It reads the page structure (element tags, classes, attributes and short labels) only to decide what to hide. It doesn't collect or send your tasks, comments, documents, names or any other workspace content.
- **ClickUp's theme colors.** To make the popup match ClickUp, the add-on copies ClickUp's current interface color values (for example its background and theme color, such as `#6347ea`) into `browser.storage.local` on your device. These are design values only, not workspace content, and they never leave your browser.
- **Instant-hide cache.** To keep hidden items from flashing while settings load, the add-on keeps a copy of its generated hide rules in `app.clickup.com`'s own browser storage (`localStorage`) on your device. The cache holds CSS selectors only, with no workspace content. ClickUp's page can technically read that storage. It contains only the selectors you'd see in this add-on's source, plus your picked-element selectors.
- **Loading-screen lists.** ClickUp also keeps its own cached lists of left-rail and top-bar buttons in that storage and uses them to draw its loading screen. At page start, the add-on removes the buttons you've hidden from those lists so they don't flash during loading. ClickUp rebuilds the full lists itself after loading.
- **Rule health.** To notice when a ClickUp update breaks a rule, the add-on stores the last date each rule found its element and the dates you used ClickUp, keeping 14 at most. This is only dates and rule names, kept in `browser.storage.local` on your device.
- **Your settings.** Your on/off choices and any elements you hid with "Pick element" are saved with `browser.storage.sync`. A picked element's default name is its visible label, such as a button's text, and you can rename it. Firefox keeps this data in your profile. If you use Firefox Sync, Firefox syncs it to your Mozilla account under Mozilla's privacy policy. The developer never receives it.
- **Sharing.** "Copy" and "Export to file" in Settings put your settings into your clipboard or a file, and only when you click them. What you do with that text is up to you.
- **Report links.** "Report" in Settings opens a GitHub "new issue" page prefilled with the rule's name and the add-on version. Nothing is sent unless you submit that issue yourself.

## What the add-on does not do
- No network requests of any kind.
- No remote code: every script ships inside the add-on package.
- No cookies, browsing history, or access to other websites.
- No data sold or transferred to third parties, and no data used for advertising, creditworthiness or lending.

## Changes
If this policy changes, the new version will be published at this URL and noted in the [changelog](CHANGELOG.md). A change that adds data collection would ship with an in-add-on notice before it takes effect.

## Contact
Open an issue at https://github.com/unstablenet/clickup-declutter/issues.

_Declutter for ClickUp is an independent project and is not affiliated with, endorsed by, or sponsored by ClickUp. "ClickUp" is a trademark of its respective owner._
