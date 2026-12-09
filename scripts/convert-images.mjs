#!/usr/bin/env node
/**
 * One-off helper: convert the heaviest referenced PNGs to WebP.
 *
 * Run manually when source images change:  node scripts/convert-images.mjs
 * The original .png files are left in place (deletion needs explicit
 * approval); only <img> references are switched to the .webp output.
 */
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const TARGETS = [
  'public/service/car22.png',
  'public/service/car3.png',
  'public/service/car4.png',
  'public/service/changes.png',
  'public/home/process1.png',
  'public/home/process2.png',
  'public/home/process3.png',
  'public/home/process4.png',
  'public/home/process5.png',
  'public/home/process6.png',
];

const fmt = (n) => `${(n / 1024).toFixed(1)} KB`;

for (const rel of TARGETS) {
  const src = path.join(ROOT, rel);
  const dst = src.replace(/\.png$/i, '.webp');
  try {
    const before = (await readFile(src)).length;
    await sharp(src).webp({ quality: 82, effort: 4 }).toFile(dst);
    const after = (await readFile(dst)).length;
    console.log(`${rel}: ${fmt(before)} -> ${fmt(after)} (-${((1 - after / before) * 100).toFixed(0)}%)`);
  } catch (err) {
    console.warn(`! ${rel}: ${err.message}`);
  }
}
