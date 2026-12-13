// Remakes docs/images/ from a running Obsidian test vault. See docs/screenshots.md.
//
//   node scripts/screenshots.mjs <debugging port> <path of a long note with properties>
//
// Obsidian must run with --remote-debugging-port=<port>, with this plugin
// installed in the open vault. The script switches the plugin and the colour
// scheme for the captures and puts both back; the note it opened stays open.
import { writeFileSync } from "node:fs";

const [port, notePath] = process.argv.slice(2);
if (!port || !notePath) {
	console.error("usage: node scripts/screenshots.mjs <debugging port> <note path>");
	process.exit(1);
}
const out = new URL("../docs/images/", import.meta.url);

async function connect(isWanted) {
	const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
	const target = targets.find((t) => t.type === "page" && isWanted(t));
	if (!target) throw new Error("no matching Obsidian window on that port");
	const socket = new WebSocket(target.webSocketDebuggerUrl);
	await new Promise((resolve) => socket.addEventListener("open", resolve));
	let id = 0;
	const waiting = new Map();
	socket.addEventListener("message", (event) => {
		const message = JSON.parse(event.data);
		waiting.get(message.id)?.(message);
		waiting.delete(message.id);
	});
	const send = (method, params = {}) =>
		new Promise((resolve) => {
			waiting.set(++id, resolve);
			socket.send(JSON.stringify({ id, method, params }));
		});
	return {
		async run(body) {
			const reply = await send("Runtime.evaluate", {
				expression: `(async () => {${body}})()`,
				awaitPromise: true,
				returnByValue: true,
			});
			const failure = reply.result.exceptionDetails;
			if (failure) throw new Error(failure.exception?.description ?? failure.text);
			return reply.result.result.value;
		},
		async capture(name, clip) {
			const reply = await send("Page.captureScreenshot", {
				format: "png",
				...(clip ? { clip: { ...clip, scale: 1 } } : {}),
			});
			writeFileSync(new URL(name, out), Buffer.from(reply.result.data, "base64"));
			console.log(`wrote docs/images/${name}`);
		},
		close: () => socket.close(),
	};
}

const main = await connect((t) => t.url.startsWith("app://"));
const state = JSON.parse(
	await main.run(`
		const file = app.vault.getAbstractFileByPath(${JSON.stringify(notePath)});
		if (!file) throw new Error("note not found in this vault");
		if (!app.plugins.manifests["hide-ui"]) throw new Error("Hide UI is not installed in this vault");
		const explorer = app.workspace.getLeavesOfType("file-explorer")[0];
		if (!explorer) throw new Error("the file explorer is not open in this vault");
		const before = {
			scheme: app.vault.getConfig("theme"),
			enabled: !!app.plugins.plugins["hide-ui"],
			size: electron.remote.getCurrentWindow().getSize(),
		};
		electron.remote.getCurrentWindow().setSize(1100, 700);
		app.setting.close();
		const leaf = app.workspace.getLeaf(false);
		await leaf.openFile(file);
		const view = leaf.getViewState();
		view.state.mode = "preview";
		await leaf.setViewState(view);
		app.workspace.leftSplit.expand();
		app.workspace.rightSplit.collapse();
		await app.workspace.revealLeaf(explorer);
		await sleep(1500);
		return JSON.stringify(before);`),
);
const set = (enabled, scheme) =>
	main.run(`
		app.changeTheme(${JSON.stringify(scheme)});
		await app.plugins[${enabled} ? "enablePlugin" : "disablePlugin"]("hide-ui");
		await sleep(800);`);

try {
	await set(false, "obsidian");
	await main.capture("before-dark.png");
	await set(true, "obsidian");
	await main.capture("after-dark.png");
	await set(true, "moonstone");
	await main.capture("after-light.png");

	// The settings open in a window of their own.
	await set(true, "obsidian");
	await main.run(`
		app.setting.open();
		await sleep(800);
		app.setting.openTabById("hide-ui");
		await sleep(800);
		const windows = electron.remote.BrowserWindow.getAllWindows();
		windows.find((w) => w.getTitle().startsWith("Settings"))?.setSize(1000, 720);
		await sleep(800);`);
	const settings = await connect((t) => t.title.startsWith("Settings"));
	const clip = JSON.parse(
		await settings.run(`
			const box = document.querySelector(".vertical-tab-content").getBoundingClientRect();
			return JSON.stringify({ x: box.x, y: box.y, width: box.width, height: 640 });`),
	);
	await settings.capture("settings-dark.png", clip);
	settings.close();
} finally {
	await main.run(`
		app.setting.close();
		app.changeTheme(${JSON.stringify(state.scheme)});
		await app.plugins[${state.enabled} ? "enablePlugin" : "disablePlugin"]("hide-ui");
		electron.remote.getCurrentWindow().setSize(${state.size[0]}, ${state.size[1]});`);
	main.close();
}
