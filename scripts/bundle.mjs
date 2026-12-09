// Builds the one-file drop-ins: bundle/ship-gen.mjs (ES module) and bundle/ship-gen.js (plain script, window.ShipGen).
import { build } from "esbuild";
import fs from "node:fs";
const base = { entryPoints: ["src/index.js"], bundle: true, target: "es2020", legalComments: "none", banner: { js: "// ship-gen (github.com/pradvan/ship-gen): copy this file into a game, do not edit it there" } };
await build({ ...base, format: "esm", outfile: "bundle/ship-gen.mjs" });
await build({ ...base, format: "iife", globalName: "ShipGen", outfile: "bundle/ship-gen.js" });
fs.copyFileSync("src/index.d.ts", "bundle/ship-gen.d.ts");
console.log("bundle/ship-gen.mjs, bundle/ship-gen.js");
