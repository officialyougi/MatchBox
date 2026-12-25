import fs from "node:fs"; import { fileURLToPath } from "node:url";
const f = globalThis.fetch; globalThis.fetch = (u, i) => String(u?.url ?? u).startsWith("file:") ? Promise.resolve(new Response(fs.readFileSync(fileURLToPath(String(u?.url ?? u))), { headers: { "content-type": "application/wasm" } })) : f(u, i);
