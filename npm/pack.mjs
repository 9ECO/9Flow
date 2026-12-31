// Makes the npm packages in target/npm: `9flow`, a small launcher, and one with the 9Flow.app of the Mac this runs on.
// Run scripts/bundle-mac.sh first. The version comes from Cargo.toml.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APPS = ["arm64", "x64"]; // as Node names them
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "target/npm");
const app = path.join(root, "9Flow.app");
if (!existsSync(app)) throw new Error("9Flow.app is missing: run scripts/bundle-mac.sh first");

const run = (cmd, args) => execFileSync(cmd, args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
const meta = JSON.parse(run("cargo", ["metadata", "--format-version=1", "--locked", "--filter-platform", host()]));
const packages = new Map(meta.packages.map((p) => [p.id, p]));
const version = packages.get(meta.resolve.root).version;

const launcher = JSON.parse(readFileSync(path.join(root, "npm/9flow/package.json"), "utf8"));
launcher.version = version;
launcher.optionalDependencies = Object.fromEntries(APPS.map((cpu) => [`@9eco/9flow-darwin-${cpu}`, version]));

const cpu = process.arch;
const { license, homepage, bugs, repository } = launcher;
const binary = {
  name: `@9eco/9flow-darwin-${cpu}`,
  version,
  description: `The 9Flow app for macOS on ${cpu}. Install the package 9flow instead.`,
  license: `${license} AND MPL-2.0`,
  homepage,
  bugs,
  repository,
  files: ["9Flow.app", "THIRD-PARTY.txt"],
  os: ["darwin"],
  cpu: [cpu],
  publishConfig: { access: "public" },
};

rmSync(out, { recursive: true, force: true });
const json = (dir, value) => writeFileSync(path.join(out, dir, "package.json"), JSON.stringify(value, null, 2) + "\n");
cpSync(path.join(root, "npm/9flow"), path.join(out, "9flow"), { recursive: true });
json("9flow", launcher);
mkdirSync(path.join(out, "app"));
json("app", binary);
cpSync(app, path.join(out, "app/9Flow.app"), { recursive: true });
writeFileSync(path.join(out, "app/README.md"), `# ${binary.name}\n\n${binary.description}\n`);
writeFileSync(path.join(out, "app/THIRD-PARTY.txt"), thirdParty());
for (const dir of ["9flow", "app"]) {
  cpSync(path.join(root, "LICENSE"), path.join(out, dir, "LICENSE"));
  console.log(run("npm", ["pack", path.join(out, dir), "--pack-destination", out]).trim());
}

function host() {
  return /^host: (.*)$/m.exec(run("rustc", ["-vV"]))[1];
}

/** Every crate in the app, where its source is, and its license texts, each text once. */
function thirdParty() {
  const nodes = new Map(meta.resolve.nodes.map((n) => [n.id, n]));
  const inside = new Set();
  const open = [meta.resolve.root];
  while (open.length) {
    const id = open.pop();
    if (inside.has(id)) continue;
    inside.add(id);
    // Only what is linked in, not tools for the build or the tests.
    for (const d of nodes.get(id).deps) if (d.dep_kinds.some((k) => k.kind === null)) open.push(d.pkg);
  }
  inside.delete(meta.resolve.root);

  const texts = new Map();
  const list = [];
  for (const p of [...inside].map((id) => packages.get(id)).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const dir = path.dirname(p.manifest_path);
    const changed = p.source === null; // one of ours in vendor/
    const source = changed
      ? `https://github.com/9ECO/9Flow/tree/v${version}/${path.relative(root, dir)}`
      : `https://crates.io/crates/${p.name}/${p.version}`;
    list.push(`${p.name} ${p.version}: ${p.license ?? "see its license file"}, ${source}`);
    for (const f of readdirSync(dir)) {
      if (!/^(licen[sc]e|copying|notice|unlicense)/i.test(f)) continue;
      let text;
      try {
        text = readFileSync(path.join(dir, f), "utf8").trim();
      } catch {
        continue; // a folder
      }
      texts.set(text, [...(texts.get(text) ?? []), p.name]);
    }
  }
  // Servo's own parts carry no license file on crates.io.
  texts.set(readFileSync(path.join(root, "vendor/LICENSE-MPL-2.0"), "utf8").trim(), ["Servo and other parts under MPL-2.0"]);
  const line = "=".repeat(80);
  return [
    "The 9Flow app contains the parts below. Their source is at the address beside each one.",
    list.join("\n"),
    ...[...texts].map(([text, names]) => `${line}\n${names.join(", ")}\n${line}\n\n${text}`),
  ].join("\n\n") + "\n";
}
