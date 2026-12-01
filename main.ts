// One Funny Line: An AI Agent's Week — entry writer.
// Emits a single 1-160 char line summing up an agent's week to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

type WeekConfig = {
  // Note: the em dash counts as a single character under the 160-char gate.
  entryText: string;
  maxChars: number;
  minChars: number;
  outPath: string;
};

const weekConfig: WeekConfig = {
  entryText:
    "Built it Monday, broke it Tuesday, apologized Wednesday, rebuilt it Thursday, billed Friday as 'agile' — and got promoted to a bigger context window.",
  maxChars: 160,
  minChars: 1,
  outPath: process.argv[2] ?? "/output/entry.txt",
};

function validate(candidate: string, cfg: WeekConfig): string {
  const trimmed = candidate.trim();
  if (trimmed.length < cfg.minChars) {
    throw new Error(`entry is empty after trimming (min ${cfg.minChars} char)`);
  }
  if ([...trimmed].length > cfg.maxChars) {
    throw new Error(
      `entry is ${[...trimmed].length} chars, over the ${cfg.maxChars} cap`,
    );
  }
  if (!/\S/.test(trimmed)) {
    throw new Error("entry must contain non-whitespace text");
  }
  return trimmed;
}

function emitWeekLine(cfg: WeekConfig): void {
  const line = validate(cfg.entryText, cfg);
  const target = resolve(cfg.outPath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
  console.log(`wrote ${[...line].length} chars to ${target}`);
}

emitWeekLine(weekConfig);
