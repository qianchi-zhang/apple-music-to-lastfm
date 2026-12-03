import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
export const productionHash =
  "9b696e40e06b2c01691e15a66bcaa2e0c8888b5c9302f0bae665ae0e8dc463ba";
export async function generateProductionRuntime() {
  const source = await readFile("apps/worker/production/worker-0.3.128.js");
  if (createHash("sha256").update(source).digest("hex") !== productionHash)
    throw Error("Pinned 0.3.128 source changed; build blocked.");
  await writeFile(
    "apps/worker/production/runtime.generated.js",
    Buffer.concat([
      source,
      Buffer.from(
        "\n// Build bridge: no changes to pinned algorithm bytes above.\nexport {loadLedger,saveLedger,fetchRecentlyPlayed};\n",
      ),
    ]),
  );
}
await generateProductionRuntime();
