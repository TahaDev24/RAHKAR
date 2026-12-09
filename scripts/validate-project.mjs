import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const root = process.cwd();
const required = [
  "index.html",
  "assets/css/rahkar.css",
  "assets/js/core.js",
  "assets/js/views.js",
  "assets/js/dialogs.js",
  "assets/js/controllers.js",
];

const fail = (message) => {
  console.error("✖ " + message);
  process.exitCode = 1;
};

for (const file of required) {
  if (!existsSync(resolve(root, file))) fail("Missing required file: " + file);
}

if (process.exitCode) process.exit(1);

const html = readFileSync(resolve(root, "index.html"), "utf8");
const css = readFileSync(resolve(root, "assets/css/rahkar.css"), "utf8");
const expectedScripts = [
  "assets/js/core.js",
  "assets/js/views.js",
  "assets/js/dialogs.js",
  "assets/js/controllers.js",
];

if (!/<html[^>]*lang="fa"[^>]*dir="rtl"/i.test(html)) fail("The document must declare Persian RTL.");
if (!html.includes('href="assets/css/rahkar.css"')) fail("The local stylesheet link is missing.");
if (/<script>[\s\S]*?<\/script>/i.test(html)) fail("Inline application scripts should stay in the JS files.");

let lastPosition = -1;
for (const script of expectedScripts) {
  const position = html.indexOf('src="' + script + '"');
  if (position < 0) fail("Missing script reference: " + script);
  if (position <= lastPosition) fail("JavaScript files are not loaded in dependency order.");
  lastPosition = position;
}

if (!css.includes("prefers-reduced-motion:reduce")) fail("Reduced-motion support is missing.");

for (const file of required.filter((item) => item.endsWith(".js"))) {
  const result = spawnSync(process.execPath, ["--check", resolve(root, file)], {
    cwd: root,
    encoding: "utf8",
  });
  if (result.status !== 0) {
    fail("JavaScript syntax check failed: " + file + "\n" + (result.stderr || result.stdout));
  } else {
    console.log("✔ Syntax: " + file);
  }
}

if (!process.exitCode) console.log("✔ RAHKAR static validation passed.");
