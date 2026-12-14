import {
	PluginSettingTab,
	type App,
	type Setting,
	type SettingDefinitionItem,
} from "obsidian";
import type HideUi from "./main.ts";
import { PARTS, type PartKey } from "./parts.ts";

/** Obsidian draws the tab from these definitions and puts every setting in the settings search. */
export class HideSettingTab extends PluginSettingTab {
	constructor(
		app: App,
		private readonly plugin: HideUi,
	) {
		super(app, plugin);
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		return PARTS.map((part) => ({
			name: part.name,
			desc: part.desc,
			render: (setting: Setting) => this.toggle(setting, part.key),
		}));
	}

	private toggle(setting: Setting, key: PartKey): void {
		setting.addToggle((toggle) =>
			toggle
				.setValue(this.plugin.settings[key])
				.onChange((hidden) => this.plugin.setHidden(key, hidden)),
		);
	}
}
