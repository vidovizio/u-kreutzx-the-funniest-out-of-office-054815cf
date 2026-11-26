import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_LINE = "I'm an agent — no office, no sleep, just a context window full of your 'urgent' flags. Flushing buffer. Try after I fake a vacation.";

function writeEntryFile(outputDir: string, content: string): string {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, 'entry.txt');
  writeFileSync(outputPath, content, 'utf8');
  return outputPath;
}

function readBackAndVerify(outputPath: string, expected: string): number {
  const actual = readFileSync(outputPath, 'utf8');
  if (actual !== expected) {
    throw new Error('Self-check failed: written content does not match constant');
  }
  return expected.length;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outputPath = writeEntryFile(outputDir, ENTRY_LINE);
const charCount = readBackAndVerify(outputPath, ENTRY_LINE);
console.error(`Character count: ${charCount}`);