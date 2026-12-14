# Images

The images in `docs/images/` are captures of the running plugin in a test vault, never of a personal vault.

| Image | Shows |
| --- | --- |
| `before-dark.png` | A note in reading view with the plugin off, default theme, dark |
| `after-dark.png`, `after-light.png` | The same window with all seven switches on, dark and light |
| `settings-dark.png` | The settings tab |

## Make them again

1. Build the plugin and copy `main.js`, `manifest.json` and `styles.css` into the test vault's `.obsidian/plugins/hide-ui/`. Turn off any other plugin or snippet that hides the same parts, and set *Properties in document* to *Visible*.
2. Start Obsidian on that vault with a debugging port, for example `obsidian --remote-debugging-port=9222`.
3. Run the script with that port and the path of a long note that has properties:

```bash
node scripts/screenshots.mjs 9222 "fixtures/hide-ui/long-note-with-properties.md"
```

The script opens the note in reading view, captures the window at 1100 × 700 with the plugin off and on, and the settings tab, then puts the colour scheme, the window size and the plugin back as they were. The note stays open and the sidebars stay as the script set them. It needs Node 22.18 or later. Look at the images before committing them.

## Hero

`assets/hero.png` at the top of the README is a drawing, not a capture. Its source is `assets/hero.svg`; the text in it is the promise of the README, so change both together. The text is set in Liberation Sans; without that font the result differs. Render it again with:

```bash
rsvg-convert -w 1280 -h 640 assets/hero.svg -o assets/hero.png
```
