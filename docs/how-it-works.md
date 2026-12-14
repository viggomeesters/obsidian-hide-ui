# How it works

| Setting (`data.json`) | Class on `body` | Matches |
| --- | --- | --- |
| `statusBar` | `hide-ui-status-bar` | `.status-bar` |
| `scrollbars` | `hide-ui-scrollbars` | `::-webkit-scrollbar` and `scrollbar-width` on every element |
| `fileExplorerButtons` | `hide-ui-file-explorer-buttons` | `.nav-header` inside the file explorer view |
| `searchSuggestions` | `hide-ui-search-suggestions` | `.suggestion-container.mod-search-suggestion` |
| `searchCounts` | `hide-ui-search-counts` | `.tree-item-flair` in search result titles, the backlinks pane and the outgoing links pane |
| `instructions` | `hide-ui-instructions` | `.prompt-instructions` |
| `propertiesReading` | `hide-ui-properties-reading` | `.metadata-container` inside `.markdown-preview-view` |

The plugin does three things:

1. On load it reads its settings; a part is hidden unless its setting is `false`. A missing or damaged `data.json` means all seven hidden.
2. For each part it adds or removes one class on the `body` of the main window. Obsidian copies the classes of that body to its other windows (a note in its own window, the settings window), so they follow along.
3. On unload it removes the seven classes. Obsidian removes `styles.css` itself.

All hiding is in [`styles.css`](../styles.css): the rules for each class, every selector starting with `body.hide-ui-…`, so a rule can only apply while its switch is on. There is no `!important`; the rules win on specificity alone.

## Scope of each rule

- **File explorer buttons** only matches the file explorer. The button rows of search, bookmarks, tags, outline and backlinks stay.
- **Search match counts** hides the count next to each file and the totals in the headings of the backlinks and outgoing links panes, also for backlinks shown in the document. It leaves the tag counts in the tags pane alone.
- **Properties in reading view** matches every rendered view of a note, so also a note embedded in another note in reading view. It leaves the properties in live preview and source mode alone. If *Settings → Editor → Properties in document* is already *Hidden*, the switch changes nothing.
- **Search suggestions** applies to every field that opens that list: the search view, and the filter and group fields of the graph view.
- **Scrollbars** applies everywhere, including menus, modals and the settings.
- **Instructions** matches what a prompt shows under its results. In Obsidian 1.15 the command palette shows none; the quick switcher does.

## Coming from Hider

The seven switches hide the same parts as the seven Hider options for them, measured side by side in a test vault. Its other options are not part of this plugin. Settings are not taken over: all seven start on.

## Checked against

Obsidian 1.15.1 on Linux, which is also the oldest version the plugin loads in (`minAppVersion`), with the default theme and with Minimal, in the dark and the light colour scheme. The class names above are Obsidian's own and may change in a later version; a part that shows up again after an update means its rule needs a new selector.
