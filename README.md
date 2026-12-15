<p align="center">
  <img src="assets/hero.png" alt="Hide UI. Hide the parts of Obsidian you do not use, one switch each. A drawing of a window before and after: the button row, the properties, the scrollbar and the status bar are gone" width="100%">
</p>

<p align="center">
  <a href="https://community.obsidian.md/plugins/hide-ui"><strong>Get it in the Obsidian community directory</strong></a> · <a href="https://github.com/viggomeesters/obsidian-hide-ui/releases/latest">Download the latest release</a> · <a href="#get-started">Get started</a> · <a href="docs/how-it-works.md">How it works</a> · <a href="LICENSE">MIT license</a>
</p>

<p align="center">
  <img src="docs/images/before-dark.png" alt="Before: a note in reading view with properties at the top, a scrollbar, a status bar in the corner and a row of buttons above the file list" width="49%">
  <img src="docs/images/after-dark.png" alt="After: the same window with the plugin on, showing only the file list and the note" width="49%">
</p>

<p align="center">The same note, before on the left and after on the right. Four of the seven parts show in this window: the row of buttons, the properties, the scrollbar and the status bar.</p>

> Needs Obsidian 1.15.1 or later. Tested on desktop (Linux).

## See it

![The plugin on in the light colour scheme: the same clean window](docs/images/after-light.png)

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

1. In Obsidian, open *Settings → Community plugins*, turn on community plugins if they are off and choose **Browse**.
2. Search for **Hide UI** and choose **Install**, then **Enable**.
3. All seven parts are hidden; switch single ones back on under *Settings → Hide UI*.

The plugin is in Obsidian's [community directory](https://community.obsidian.md/plugins/hide-ui), so updates arrive through Obsidian.

To install it by hand instead: download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/viggomeesters/obsidian-hide-ui/releases/latest), put them in the folder `<your vault>/.obsidian/plugins/hide-ui/` (`.obsidian` is a hidden folder), reload the list of installed plugins under *Settings → Community plugins* and turn on **Hide UI**. To build it yourself: `npm ci && npm run build`.

## Under the hood

Each switch puts one class on the page, and the CSS rule for that class does the hiding. The plugin never touches the elements themselves, so there is nothing to keep in sync and nothing to clean up.

- [How it works, and what each switch matches](docs/how-it-works.md)
- [Development and images](CONTRIBUTING.md)

## Status and privacy

Version 0.1.0 is the first release; see the [changelog](CHANGELOG.md). Not tested on mobile. A plugin that shows a message in the status bar is hidden along with the bar.

No network access and no telemetry. The plugin reads and writes only its own seven settings.

[Contributing](CONTRIBUTING.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [MIT license](LICENSE)
