import { Plugin } from "obsidian";
import { PARTS, readSettings, type HideSettings, type PartKey } from "./parts.ts";
import { HideSettingTab } from "./settings.ts";

export default class HideUi extends Plugin {
	settings: HideSettings = readSettings(null);

	async onload(): Promise<void> {
		this.settings = readSettings(await this.loadData());
		this.apply();
		this.addSettingTab(new HideSettingTab(this.app, this));
	}

	onunload(): void {
		for (const part of PARTS) this.body().classList.remove(part.cls);
	}

	/** Settings changed on disk, for example by a sync. */
	async onExternalSettingsChange(): Promise<void> {
		this.settings = readSettings(await this.loadData());
		this.apply();
	}

	async setHidden(key: PartKey, hidden: boolean): Promise<void> {
		this.settings[key] = hidden;
		this.apply();
		await this.saveData(this.settings);
	}

	/** One class per hidden part; styles.css does the hiding. */
	private apply(): void {
		for (const part of PARTS) {
			this.body().classList.toggle(part.cls, this.settings[part.key]);
		}
	}

	/** The body of the main window; Obsidian copies its classes to other windows. */
	private body(): HTMLElement {
		return this.app.workspace.containerEl.ownerDocument.body;
	}
}
