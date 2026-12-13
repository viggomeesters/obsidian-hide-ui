# Hide UI

Hide the status bar, scrollbars and other parts of the Obsidian interface you do not use, one switch each.

![A note in reading view with the plugin on: no properties, no scrollbar, no status bar, and no row of buttons above the file list](docs/images/after-dark.png)

> Version 0.1.0, not released yet: install it from source (below). Tested on desktop (Linux, Obsidian 1.15.1).

## See it

![The same window with the plugin off: properties at the top of the note, a scrollbar, a status bar in the corner and a row of buttons above the file list](docs/images/before-dark.png)

The same note with the plugin off. Turn it on and four things in this window step aside; the note stays.

![The plugin on in the light colour scheme](docs/images/after-light.png)

It hides, it does not restyle: your theme and colour scheme stay as they are.

![The settings: seven switches, one for each part](docs/images/settings-dark.png)

Seven switches. Each one works at once, without a restart.

## Who it is for

You know your way around Obsidian and some parts of the window only take up room: a status bar you never read, scrollbars next to a trackpad, key hints you know by heart. Hide UI takes exactly those away and leaves everything else alone.

- **Quiet window.** More room for the note, less around it.
- **Your choice per part.** Seven switches, all on at the start; turn back on what you miss.
- **Nothing lost.** Hidden is not removed: scrolling, shortcuts and properties keep working, and turning the plugin off brings everything back.

| Switch | Hides |
| --- | --- |
| Status bar | The bar in the bottom right corner, including what other plugins show there |
| Scrollbars | All scrollbars |
| File explorer buttons | The row of buttons above the file list, such as new note, new folder and sort |
| Search suggestions | The list of search options and recent searches under a search field |
| Search match counts | The match counts in search results, backlinks and outgoing links: per file and in the pane headings |
| Instructions | The key hints under the quick switcher and other prompts |
| Properties in reading view | The properties at the top of a note in reading view; they stay while editing |

## Get started

1. Build the plugin: `npm ci && npm run build`.
2. Copy `main.js`, `manifest.json` and `styles.css` to `<your vault>/.obsidian/plugins/hide-ui/`.
3. Turn on **Hide UI** under *Settings → Community plugins*. All seven parts are hidden; switch single ones back on under *Settings → Hide UI*.

## Under the hood

Each switch puts one class on the page, and the CSS rule for that class does the hiding. The plugin never touches the elements themselves, so there is nothing to keep in sync and nothing to clean up.

- [How it works, and what each switch matches](docs/how-it-works.md)
- [Development and screenshots](CONTRIBUTING.md)

## Status and privacy

Version 0.1.0 is the first version and has no release yet; see the [changelog](CHANGELOG.md). Not tested on mobile. A plugin that shows a message in the status bar is hidden along with the bar.

No network access and no telemetry. The plugin reads and writes only its own seven settings.

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT license](LICENSE)
