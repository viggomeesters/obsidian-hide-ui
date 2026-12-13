/**
 * The seven interface parts this plugin can hide. Each part is one setting and
 * one class on the body; styles.css holds the rule that does the hiding.
 * Free of Obsidian, so the tests can read it.
 */
export const PARTS = [
	{
		key: "statusBar",
		cls: "hide-ui-status-bar",
		name: "Status bar",
		desc: "Hide the bar in the bottom right corner, including what other plugins show there.",
	},
	{
		key: "scrollbars",
		cls: "hide-ui-scrollbars",
		name: "Scrollbars",
		desc: "Hide all scrollbars. Scrolling keeps working.",
	},
	{
		key: "fileExplorerButtons",
		cls: "hide-ui-file-explorer-buttons",
		name: "File explorer buttons",
		desc: "Hide the row of buttons above the file list: new note, new folder, sort and collapse.",
	},
	{
		key: "searchSuggestions",
		cls: "hide-ui-search-suggestions",
		name: "Search suggestions",
		desc: "Hide the list of search options and recent searches that opens under a search field.",
	},
	{
		key: "searchCounts",
		cls: "hide-ui-search-counts",
		name: "Search match counts",
		desc: "Hide the number of matches next to each file in search results, backlinks and outgoing links.",
	},
	{
		key: "instructions",
		cls: "hide-ui-instructions",
		name: "Instructions",
		desc: "Hide the key hints under the quick switcher and other prompts.",
	},
	{
		key: "propertiesReading",
		cls: "hide-ui-properties-reading",
		name: "Properties in reading view",
		desc: "Hide the properties at the top of a note in reading view. They stay visible while editing.",
	},
] as const;

export type PartKey = (typeof PARTS)[number]["key"];
export type HideSettings = Record<PartKey, boolean>;

function allOn(): HideSettings {
	const settings: Partial<HideSettings> = {};
	for (const part of PARTS) settings[part.key] = true;
	return settings as HideSettings;
}

export const DEFAULT_SETTINGS: Readonly<HideSettings> = allOn();

/** Settings from saved data: a part is hidden unless the data says `false`. */
export function readSettings(data: unknown): HideSettings {
	const settings = { ...DEFAULT_SETTINGS };
	if (typeof data !== "object" || data === null) return settings;
	const saved = data as Partial<Record<PartKey, unknown>>;
	for (const part of PARTS) {
		if (saved[part.key] === false) settings[part.key] = false;
	}
	return settings;
}
