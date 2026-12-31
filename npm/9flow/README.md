# 9Flow

**Teach your browser once, run it every day.**

9Flow is a free, open-source browser for automating work on websites. Show it a task once, save the steps as a flow, and run that flow again whenever you need it, mostly without an AI model. It is built on the [Servo](https://servo.org) engine, not Chromium.

> **Status:** early prototype, macOS only.

## Install

```bash
npm install -g 9flow
9flow            # opens the browser
9flow help       # the commands for agents and scripts
```

Your flows, reports and settings are in `~/Library/Application Support/9Flow`. Removing the package leaves them there.

## Use it from an AI agent

```bash
claude mcp add 9flow -- 9flow mcp
codex mcp add 9flow -- 9flow mcp
```

The first time an agent comes, 9Flow asks you in its window whether to let it in.

## Good to know

- The app has no Apple developer signature yet. After an update, macOS may ask again whether 9Flow may use its key in your Keychain: choose Always Allow.
- To start 9Flow at login or keep schedules running, install it with `-g`, not through `npx`, whose copies are temporary.

Everything else, including known limits, is in the [project's README](https://github.com/9ECO/9Flow#readme).

## License

MIT. The Servo engine inside the app is under the MPL 2.0; `THIRD-PARTY.txt` in the package with the app names every part and where its source is.
