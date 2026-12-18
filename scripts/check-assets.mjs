/**
 * Fail if src/ names a /assets/ file that public/assets/ lacks, letter case included: the Mac
 * ignores case, the live server does not. Part of `./bin/dev check`.
 */
import { readdirSync, readFileSync } from "node:fs";

const onDisk = new Set(readdirSync("public/assets"));
const named = readdirSync("src", { recursive: true })
  .filter((file) => /\.(tsx?|css)$/.test(file))
  .flatMap((file) =>
    [...readFileSync(`src/${file}`, "utf8").matchAll(/["'(]\/assets\/([^"')]+)/g)].map(
      ([, name]) => ({ file, name }),
    ),
  );
const missing = named.filter(({ name }) => !onDisk.has(name));

for (const { file, name } of missing) console.error(`src/${file}: no public/assets/${name}`);
if (named.length === 0)
  console.error("No /assets/ references found in src/ — is the pattern stale?");
if (missing.length > 0 || named.length === 0) process.exit(1);
console.log(`${named.length} asset references, all present`);
