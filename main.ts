// Cutest Kitten Picture Showdown entrypoint (round 2).
// Verifies the bundled kitten picture really is an eligible PNG, then
// copies it to the competition output location for judging.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const sourcePath = join(here, "kitten.png");

// The grader reads /output/entry.png. The env override exists only so
// the entry can be smoke-tested locally without touching /output.
const outputDir = process.env.KITTEN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.png");

const MAX_BYTES = 1024 * 1024; // 1 MiB competition limit
const MAX_DIMENSION = 1024; // pixels per side
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

interface PngInfo {
  width: number;
  height: number;
  bitDepth: number;
  colorType: number;
}

// Read the IHDR chunk that follows the 8-byte PNG signature:
// 4-byte length, "IHDR", then width/height as big-endian uint32.
function parsePngHeader(bytes: Buffer): PngInfo {
  if (bytes.length < 33) {
    throw new Error("kitten.png is too short to hold a PNG IHDR chunk");
  }
  const ihdrType = bytes.subarray(12, 16).toString("ascii");
  if (ihdrType !== "IHDR") {
    throw new Error(`kitten.png first chunk is "${ihdrType}", expected "IHDR"`);
  }
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
    bitDepth: bytes[24],
    colorType: bytes[25],
  };
}

function verifyEligible(bytes: Buffer): PngInfo {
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

  // A truncated download can keep a valid header while losing image
  // data; every complete PNG ends with the 12-byte IEND chunk.
  const IEND_TRAILER = Buffer.from([
    0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
  ]);
  if (
    bytes.length < IEND_TRAILER.length ||
    !bytes.subarray(bytes.length - IEND_TRAILER.length).equals(IEND_TRAILER)
  ) {
    throw new Error("kitten.png does not end with an IEND chunk; the file looks truncated");
  }

  const info = parsePngHeader(bytes);
  if (info.width === 0 || info.height === 0) {
    throw new Error(`kitten.png reports a zero dimension (${info.width}x${info.height})`);
  }
  if (info.width > MAX_DIMENSION || info.height > MAX_DIMENSION) {
    throw new Error(
      `kitten.png is ${info.width}x${info.height}, over the ${MAX_DIMENSION}px per-side limit`,
    );
  }
  return info;
}

async function main(): Promise<void> {
  const bytes = await readFile(sourcePath);
  const info = verifyEligible(bytes);

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, bytes);
  console.log(
    `entry ready: ${outputPath} (${bytes.length} bytes, ${info.width}x${info.height}, ` +
      `bit depth ${info.bitDepth}, color type ${info.colorType}, PNG verified)`,
  );
}

await main();
