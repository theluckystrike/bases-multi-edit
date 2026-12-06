# Bases Multi-Row Edit

Change one property across selected rows in a Bases table. See each note's old and new value before you apply, then undo the batch from the same session.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-multi-edit/HEAD/docs/selection.png" alt="Project review table with two selected rows" width="720">

Pro adds saved bulk actions and 20 session undo batches. [Get Pro for $29 once](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time&metadata_source=bases-multi-edit) for lifetime access, or choose the [$9/mo monthly plan](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring&metadata_source=bases-multi-edit) and cancel anytime.

Mark projects done, add a tag to notes that already have tags, rename one tag in place, or clear an old owner property. Selection stays in the view, not in your notes.

## Features

### Select rows within a Bases query

<img src="https://raw.githubusercontent.com/theluckystrike/bases-multi-edit/HEAD/docs/bases-multi-edit.gif" alt="Select rows, preview an edit, apply it, and undo" width="720">

Choose the Multi-row edit view in a Base. It shows a table with the query's filters, sorting, and visible columns. Check rows, use Select visible to pick every row in the view, or use Invert selection to flip checked and unchecked visible rows in one click, then choose Edit selected.

Selection lasts while the view is open. When a query update hides a row, that row leaves the selection. Only Markdown notes appear as rows. The view flattens grouped results into one list.

### Preview typed property changes

<img src="https://raw.githubusercontent.com/theluckystrike/bases-multi-edit/HEAD/docs/preview.png" alt="Per-note preview of status changing from todo to done" width="720">

Enter a top-level property name, an operation and a value type, and choose Preview changes. Names match without regard to case: `status` updates an existing `Status` key. Ambiguous duplicate keys are skipped. Set supports text, decimal numbers, checkboxes, and simple lists. Remove property deletes the whole key.

The preview lists each selected note with its old and proposed value. Missing properties show as absent. Notes whose values already match show as unchanged and are left out of the apply count. Nothing is written before you choose Apply. Editing a control discards the preview.

### Append or remove list items

<img src="https://raw.githubusercontent.com/theluckystrike/bases-multi-edit/HEAD/docs/append.png" alt="Preview appending review to empty and scalar tag properties" width="720">

Lists use JSON syntax such as `["project", "review"]`. Items can be text, finite numbers, booleans, or null. Empty properties become empty lists, and a scalar becomes a one-item list. Append keeps the existing items and their order and adds each new item once. Item matching is exact and case sensitive.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-multi-edit/HEAD/docs/remove.png" alt="Preview removing review from tag lists" width="720">

Remove list items keeps nonmatching values. Missing notes, unreadable YAML, and incompatible properties appear with a skipped reason beside the note path. Other notes remain available to apply.

### Replace a list item in place

<img src="https://raw.githubusercontent.com/theluckystrike/bases-multi-edit/HEAD/docs/replace.png" alt="Preview replacing the project tag with area" width="720">

Replace list items renames one item and keeps the others. Enter the items to find in Find items, for example `["project"]`, and the new items in Value, for example `["area"]`. The first found item takes the new items at its place, and other found items go. A new item that the list already has is not added again. For `tags`, matching ignores a leading `#` and letter case, and new tags are written without `#`. A note without a match stays unchanged.

### Apply with conflict checks and undo

<img src="https://raw.githubusercontent.com/theluckystrike/bases-multi-edit/HEAD/docs/undo.png" alt="Completed batch with an undo button" width="720">

Apply writes one note at a time. Before each write, it compares the file's modified time and size with the preview. A note is skipped when Obsidian has seen a change to its file after the preview, for example from sync. The result shows "File changed since preview" and the path. A later change to other properties or the body is kept. Apply also checks the target property inside the write. A test changes 500 notes in one batch and restores them with one undo.

Apply and undo re-serialize the whole frontmatter through Obsidian. YAML comments can be lost, and quoting, formatting, and key order can change. The preview shows this warning. Undo restores property values or absence, not the original YAML text. Note body text is preserved.

Undo restores the property when it still has the applied value, and keeps other changes to the note. If the target property changed since apply, undo skips it and keeps it for another attempt. Undo history stays in memory and ends when Obsidian restarts or the plugin reloads.

### Save repeated actions with Pro

<img src="https://raw.githubusercontent.com/theluckystrike/bases-multi-edit/HEAD/docs/settings.png" alt="Optional Pro offer and GitHub account controls" width="720">

Pro adds Save action and a saved action picker to the edit dialog. An action stores the property, operation, type, and input. It never stores a row selection. Choose the notes, load the action, and preview it. Up to 50 actions are stored locally. Clear saved actions in settings removes them all. Without Pro, Save action shows a Sponsor notice and saves nothing.

Pro also keeps up to 20 undo batches during the current plugin session. Without Pro, a new apply tells you when it drops the earlier batch. A batch with unresolved undo conflicts stays at the top until those entries can be restored.

## Install

Requires Obsidian 1.13.4 or newer with the core Bases plugin enabled. Search for Bases Multi-Row Edit in Community plugins, install it, and enable it.

For manual installation, put `main.js`, `manifest.json`, and `styles.css` from a release into `<vault>/.obsidian/plugins/bases-multi-edit/`. Reload plugins and enable it. It uses core APIs and supports desktop and mobile layouts.

## Usage

1. Open a Base and add or switch to a Multi-row edit view.
2. Adjust the Base filters and visible properties to show the notes you need.
3. Check the rows to change and choose Edit selected.
4. Enter a property, operation, type, and value.
5. Choose Preview changes and read the per-note results.
6. Apply, read any skipped paths, and use Undo last batch if needed.

For example, set property `status`, operation Set value, type Text, and value `done`. To add a tag, choose property `tags`, Append list items, List, and `["review"]`. To remove it, choose Remove list items. To rename it, choose Replace list items with Find items `["review"]` and Value `["checked"]`.

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

The settings tab explains how to open the editing view and shows the optional Pro offer and GitHub Sponsors account controls.

## FAQ

### Does this use the built-in table's selection?

It supplies its own Bases table view through the public API. Switch to Multi-row edit to use its checkboxes. It does not read private selection state from the built-in table.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across every NoteMods plugin. After 150 licenses sold, the founding tier is closed. Pick [$29 once for lifetime Pro](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) before the next tier moves to $49 and then $79, or pick [$9/mo monthly](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) and cancel anytime.

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro monthly | $9/mo (cancel anytime) | All Pro features in this plugin and every NoteMods plugin |
| NoteMods Pro lifetime | $29 once (next tier $49, then $79) | All Pro features in this plugin and every NoteMods plugin with no recurring billing |

Explore the [NoteMods starter vault](https://notemods.com/starter-vault/), browse [free NoteMods tools](https://notemods.com/tools/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.
## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=bases-multi-edit&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Bases Multi-Row Edit makes no network requests. Sign in uses the GitHub device flow. Bases Multi-Row Edit sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Bases Multi-Row Edit sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Visit [NoteMods](https://notemods.com/) for product information. Report bugs in this repository's issue tracker with your Obsidian version, the operation and a small example. Do not send account tokens or private notes.

Build from source with `npm ci`, `npm run build`, and `npm test`. The source and tests are licensed under MIT.

## 30-second workflow quickstart

1. Open any Base in Obsidian and switch to the Multi-row edit view to display row checkboxes next to your query results.
2. Check the notes you want to change (or pick Select visible), click Edit selected, and enter the target property, operation, type, and value.
3. Click Preview changes to inspect every note's old and new value before anything writes, then click Apply and use Undo last batch anytime in that session.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 once)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Subscribe monthly ($9/mo, cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs a vault workflow built to spec, [NoteMods Custom](https://notemods.com/custom/) offers a $199 tweak, a $999 sprint, and a $9,999 same-day dedicated build. For ready-made upgrades across every NoteMods plugin, [NoteMods Pro](https://notemods.com/pro/) is $9/mo monthly or $29 lifetime.
