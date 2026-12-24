// Writes the README's pictures into docs/: npm run showcase
import { execFileSync } from "node:child_process";
const run = (...a) => console.log(execFileSync(process.execPath, ["scripts/sheet.mjs", ...a.map(String)]).toString().trim());
run("docs/types.png", "types", 2);
run("docs/factions.png", "factions", 2);
run("docs/cockpits.png", "hulls", 2);
run("docs/car.png", "car", 4);
run("docs/vehicles.png", "vehicles", 4);
run("docs/traffic.png", "traffic", 6);
run("docs/carrier.png", "carrier", 1);
run("docs/aspects.png", "aspects", 2);
run("docs/damage.png", "damage", 2);
run("docs/frame.png", "cutaway", 2, "corvette", "takoma");
run("docs/inside.png", "rooms", 2, "corvette");
// and the moving ones
console.log(execFileSync(process.execPath, ["scripts/film.mjs", "docs"]).toString().trim());
