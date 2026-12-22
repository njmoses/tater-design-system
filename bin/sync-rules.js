#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.join(packageRoot, 'rules');
const destDir = path.join(process.cwd(), '.cursor', 'rules');

if (!fs.existsSync(sourceDir)) {
  console.error(`tater-sync-rules: missing rules folder at ${sourceDir}`);
  process.exit(1);
}

fs.mkdirSync(destDir, { recursive: true });

const files = fs
  .readdirSync(sourceDir)
  .filter((file) => file.endsWith('.mdc'))
  .sort();

if (files.length === 0) {
  console.log('tater-sync-rules: no .mdc files found in the package rules folder.');
  process.exit(0);
}

const changed = [];

for (const file of files) {
  const sourcePath = path.join(sourceDir, file);
  const destPath = path.join(destDir, file);
  const next = fs.readFileSync(sourcePath);
  const previous = fs.existsSync(destPath) ? fs.readFileSync(destPath) : null;

  fs.writeFileSync(destPath, next);

  if (!previous || !previous.equals(next)) {
    changed.push(file);
  }
}

if (changed.length === 0) {
  console.log('tater-sync-rules: rules are already up to date.');
} else {
  console.log('tater-sync-rules: updated files:');
  for (const file of changed) {
    console.log(`  - ${file}`);
  }
}
