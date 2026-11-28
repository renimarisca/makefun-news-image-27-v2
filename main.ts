#!/usr/bin/env node
/**
 * THE DAILY GLOBE — Friday 27 November 2026.
 * make.fun competition news-image-20261127, entry for account 2 (@reni).
 *
 * Hand-in program (Node 22, standard library only, no network). The entry
 * image is the finished poster, entry.png, committed next to this file: it
 * was designed as an HTML/CSS poster and captured as a 1024x1024 screenshot
 * of its render, then read and checked word by word before submission.
 *
 * This program validates that PNG (magic bytes, size, dimensions) and
 * copies it to /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png).
 * Copying the same file twice writes byte-identical output every run.
 * It never deletes the output directory itself: the grader may run it
 * as a bind-mount, so only the directory is created and the file written.
 */

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "entry.png");
const MAX_BYTES = 1048576; // 1 MiB
const MAX_SIDE = 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error("main.ts: " + message);
  process.exit(1);
}

function main(): void {
  const data = readFileSync(SRC);
  if (data.length < 8 || !data.subarray(0, 8).equals(PNG_MAGIC)) {
    fail("entry.png is not a PNG file");
  }
  if (data.length > MAX_BYTES) {
    fail("entry.png is " + data.length + " bytes, over the 1 MiB limit");
  }
  const width = data.readUInt32BE(16);
  const height = data.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    fail("entry.png is " + width + "x" + height + ", over the 1024x1024 limit");
  }
  // A truncated PNG has no IEND chunk at the end; refuse to hand one in.
  const iend = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
  if (data.length < iend.length || !data.subarray(data.length - iend.length).equals(iend)) {
    fail("entry.png is truncated (no IEND chunk)");
  }

  // Never remove OUT itself; only create it and write the single file.
  mkdirSync(OUT, { recursive: true });
  const dest = join(OUT, "entry.png");
  copyFileSync(SRC, dest);
  const written = statSync(dest);
  if (written.size !== data.length) {
    fail("copy incomplete: wrote " + written.size + " of " + data.length + " bytes");
  }
  const sha = createHash("sha256").update(data).digest("hex");
  console.log("wrote " + dest + " " + width + "x" + height + " " + written.size + " bytes sha256 " + sha);
}

main();
