import { createWriteStream } from "node:fs";
import { mkdir, readFile, readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { assetOrigin } from "./asset-origin.mjs";

const source = "src/assets";
const output = "dist";
const descriptors = (await readdir(source)).filter((name) => name.endsWith(".asset.json"));

async function copyAsset(name) {
  const { url, content_type: type } = JSON.parse(await readFile(join(source, name), "utf8"));
  if (!/^\/__l5e\/assets-v1\/[\da-f-]{36}\/[\w.-]+\.(?:jpe?g|png|svg|webp|mp4|webm)$/i.test(url)) {
    throw new Error(`Unexpected media path in ${name}`);
  }
  const response = await fetch(new URL(url, assetOrigin), {
    redirect: "error",
    signal: AbortSignal.timeout(120_000),
  });
  const receivedType = response.headers.get("content-type");
  if (!response.ok || !response.body || !receivedType?.startsWith(`${type.split("/")[0]}/`)) {
    throw new Error(`Cannot copy ${name}: ${response.status} ${receivedType}`);
  }
  const file = join(output, url.slice(1));
  await mkdir(dirname(file), { recursive: true });
  await pipeline(Readable.fromWeb(response.body), createWriteStream(file));
}

for (let index = 0; index < descriptors.length; index += 8) {
  await Promise.all(descriptors.slice(index, index + 8).map(copyAsset));
}
console.log(`Copied ${descriptors.length} existing media assets into ${output}.`);
