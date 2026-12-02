// Cutest Kitten Picture Showdown entrypoint.
// Copies the bundled kitten picture to the competition output location,
// after verifying that the file really is a PNG within the size limit.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const sourcePath = join(here, "kitten.png");
const outputDir = "/output";
const outputPath = join(outputDir, "entry.png");

const MAX_BYTES = 1024 * 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

async function main(): Promise<void> {
  const bytes = await readFile(sourcePath);

  // Guard the competition gate locally so a bad bundle fails loudly
  // here instead of silently producing an ineligible output file.
  if (bytes.length === 0) {
    throw new Error("kitten.png is empty; refusing to write an empty entry");
  }
  if (bytes.length > MAX_BYTES) {
    throw new Error(
      `kitten.png is ${bytes.length} bytes, over the 1 MiB (${MAX_BYTES} byte) limit`,
    );
  }
  if (
    bytes.length < PNG_SIGNATURE.length ||
    !bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)
  ) {
    throw new Error("kitten.png does not start with a PNG signature; refusing to write entry");
  }

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, bytes);
  console.log(`entry ready: ${outputPath} (${bytes.length} bytes, PNG signature verified)`);
}

await main();
