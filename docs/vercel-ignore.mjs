// Vercel's ignoreCommand (see vercel.json): exit 0 skips the build, exit 1
// runs it.
//
// paramour.dev documents the latest release, not the head of main, so a
// production build is skipped while main holds changesets that no release has
// consumed. The changesets decide, not the files a commit touches: a docs-only
// commit still builds the whole tree, so it would publish the docs of any
// feature that merged before it and hasn't been released.
import { spawnSync } from "node:child_process";
import console from "node:console";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

const changesetDir = join(import.meta.dirname, "../.changeset");

function pendingChangesets() {
  // In pre mode a released changeset keeps its file until the final release;
  // pre.json lists the ones already consumed.
  const preFile = join(changesetDir, "pre.json");
  const released = existsSync(preFile)
    ? JSON.parse(readFileSync(preFile, "utf8")).changesets
    : [];
  return readdirSync(changesetDir)
    .filter((file) => file.endsWith(".md") && file !== "README.md")
    .map((file) => file.slice(0, -".md".length))
    .filter((id) => !released.includes(id));
}

if (process.env.VERCEL_ENV === "production") {
  const pending = pendingChangesets();
  if (pending.length > 0) {
    console.log(`Skipping: unreleased changesets (${pending.join(", ")}).`);
    process.exit(0);
  }
}

// Previews, and production with nothing unreleased: build when the commit
// touches something the site is built from.
const diff = spawnSync(
  "git",
  [
    "diff",
    "--quiet",
    "HEAD^",
    "HEAD",
    "--",
    ".",
    "../packages",
    "../pnpm-lock.yaml",
  ],
  { cwd: import.meta.dirname, stdio: "inherit" },
);
process.exit(diff.status === 0 ? 0 : 1);
