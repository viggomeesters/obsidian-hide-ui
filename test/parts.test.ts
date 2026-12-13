import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { DEFAULT_SETTINGS, PARTS, readSettings } from "../src/parts.ts";

const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const classesInCss = new Set(css.match(/hide-ui-[a-z-]+/g));

test("there are seven parts, each with its own setting and class", () => {
	assert.equal(PARTS.length, 7);
	assert.equal(new Set(PARTS.map((part) => part.key)).size, 7);
	assert.equal(new Set(PARTS.map((part) => part.cls)).size, 7);
});

test("every part has a rule in styles.css and every rule has a part", () => {
	assert.deepEqual(
		[...classesInCss].sort(),
		PARTS.map((part) => part.cls).sort(),
	);
});

test("every rule in styles.css only applies under a class the plugin sets", () => {
	const rules = css.replace(/\/\*[\s\S]*?\*\//g, "").match(/[^{}]+(?=\{)/g) ?? [];
	assert.ok(rules.length >= 7);
	for (const rule of rules) {
		for (const selector of rule.split(",")) {
			assert.match(selector.trim(), /^body\.hide-ui-[a-z-]+(\s|$)/);
		}
	}
});

test("styles.css hides without !important and without :has", () => {
	assert.doesNotMatch(css, /!important/);
	assert.doesNotMatch(css, /:has\(/);
});

test("all seven parts are hidden by default", () => {
	assert.deepEqual(Object.values(DEFAULT_SETTINGS), Array(7).fill(true));
	assert.deepEqual(readSettings(null), DEFAULT_SETTINGS);
	assert.deepEqual(readSettings(undefined), DEFAULT_SETTINGS);
});

test("saved data switches single parts off and ignores anything else", () => {
	const settings = readSettings({
		statusBar: false,
		scrollbars: "no",
		hideTabs: true,
	});
	assert.equal(settings.statusBar, false);
	assert.equal(settings.scrollbars, true);
	assert.deepEqual(Object.keys(settings).sort(), PARTS.map((part) => part.key).sort());
});

test("reading settings does not change the defaults", () => {
	readSettings({ instructions: false }).scrollbars = false;
	assert.equal(DEFAULT_SETTINGS.instructions, true);
	assert.equal(DEFAULT_SETTINGS.scrollbars, true);
});
