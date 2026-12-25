import { build } from "esbuild"; import { spawnSync } from "node:child_process";
await build({ entryPoints: ["core.test.mjs"], bundle: true, outfile: ".build/core.mjs", format: "esm", platform: "node", target: "node22", external: ["@anomaorg/*", "viem", "viem/*", "@noble/*"], logLevel: "warning" });
process.exit(spawnSync(process.execPath, ["--import", "./shim.mjs", "--test", ".build/core.mjs"], { stdio: "inherit" }).status ?? 1);
