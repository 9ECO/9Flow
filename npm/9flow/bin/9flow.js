#!/usr/bin/env node
// Finds the 9Flow.app that npm installed for this Mac and hands everything over to it.
"use strict";

const { spawn } = require("node:child_process");
const path = require("node:path");

const PACKAGE = `@9eco/9flow-${process.platform}-${process.arch}`;

function fail(message) {
  console.error(message);
  process.exit(1);
}

let app;
try {
  app = path.join(path.dirname(require.resolve(`${PACKAGE}/package.json`)), "9Flow.app");
} catch {
  fail(
    process.platform === "darwin"
      ? `9Flow: the package ${PACKAGE} is missing. Install again without --omit=optional: npm install -g 9flow`
      : "9Flow runs only on macOS so far. See https://github.com/9ECO/9Flow",
  );
}

const args = process.argv.slice(2);
// With no arguments this is a normal app: opened by macOS, it stays when the terminal closes.
const [program, words] = args.length ? [path.join(app, "Contents/MacOS/9flow"), args] : ["/usr/bin/open", [app]];
const child = spawn(program, words, { stdio: "inherit" });

// Ctrl-C reaches the child by itself. Here it only must not end this process first.
process.on("SIGINT", () => {});
for (const signal of ["SIGTERM", "SIGHUP"]) process.on(signal, () => child.kill(signal));

child.on("error", (e) => fail(`9Flow could not start: ${e.message}`));
child.on("exit", (code, signal) => process.exit(code ?? 128 + require("node:os").constants.signals[signal]));
