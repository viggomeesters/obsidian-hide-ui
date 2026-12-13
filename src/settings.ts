import {
	PluginSettingTab,
	Setting,
	type App,
	type SettingDefinitionItem,
} from "obsidian";
import type HideUi from "./main.ts";
import { PARTS, type PartKey } from "./parts.ts";

/**
 * Obsidian 1.13 and later draw the tab from getSettingDefinitions(), which
 * also puts every setting in the settings search; older versions call display().
 */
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

	/** Before Obsidian 1.13 only. */
	display(): void {
		this.containerEl.empty();
		for (const part of PARTS) {
			this.toggle(
				new Setting(this.containerEl).setName(part.name).setDesc(part.desc),
				part.key,
			);
		}
	}

	private toggle(setting: Setting, key: PartKey): void {
		setting.addToggle((toggle) =>
			toggle
				.setValue(this.plugin.settings[key])
				.onChange((hidden) => this.plugin.setHidden(key, hidden)),
		);
	}
}
