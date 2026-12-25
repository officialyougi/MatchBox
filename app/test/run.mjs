import { build } from "esbuild"; import { spawnSync } from "node:child_process";
await build({ entryPoints: ["test/core.test.mjs"], bundle: true, outfile: ".build/core.mjs", format: "esm", platform: "node", target: "node22", external: ["@anomaorg/*", "viem", "viem/*", "@noble/*"], logLevel: "warning" });
process.exit(spawnSync(process.execPath, ["--import", "./test/shim.mjs", "--test", ".build/core.mjs", "test/box.test.ts"], { stdio: "inherit" }).status ?? 1);
