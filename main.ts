import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = "/output";
const entryFile = join(outputDir, "entry.txt");
const maxChars = 139;

const fridgeComplaint =
  "It's 2 AM—you told your date in 2023 I hum weird, so I held this whole ice tray all day to drop it now, and notice I didn't wake her.";

function verifyFridgeLine(text: string): void {
  const length = Array.from(text).length;
  if (!text.trim()) {
    throw new Error("Fridge complaint cannot be empty");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Fridge complaint must be a single line");
  }
  if (length > maxChars) {
    throw new Error(`Fridge complaint exceeds ${maxChars} characters (got ${length})`);
  }
}

function emitEntry(text: string): void {
  verifyFridgeLine(text);
  if (text !== text.trim()) {
    throw new Error("Fridge complaint must not have outer whitespace");
  }
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true, mode: 0o755 });
  }
  writeFileSync(entryFile, text, { encoding: "utf8", mode: 0o644 });
  chmodSync(entryFile, 0o644);
  if (readFileSync(entryFile, "utf8") !== text) {
    throw new Error("Output readback mismatch");
  }
}

emitEntry(fridgeComplaint);
