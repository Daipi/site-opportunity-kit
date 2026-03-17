#!/usr/bin/env node

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const toolkitRoot = path.resolve(__dirname, "..");
const templateDir = path.join(toolkitRoot, "assets", "opportunity");

function printUsage() {
  console.error(
    "Usage: npm run init:opportunity -- <slug> [display name] [--output-dir <path>] [--date YYYY-MM-DD]",
  );
}

function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toTitleCase(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function parseArgs(argv) {
  const positional = [];
  let outputDir = path.join(process.cwd(), "research", "opportunities");
  let date = new Date().toISOString().slice(0, 10);

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--output-dir") {
      outputDir = path.resolve(argv[index + 1] ?? "");
      index += 1;
      continue;
    }

    if (arg === "--date") {
      date = argv[index + 1] ?? "";
      index += 1;
      continue;
    }

    positional.push(arg);
  }

  return { positional, outputDir, date };
}

async function main() {
  const { positional, outputDir, date } = parseArgs(process.argv.slice(2));

  if (positional.length === 0) {
    printUsage();
    process.exitCode = 1;
    return;
  }

  const slug = slugify(positional[0]);

  if (!slug) {
    console.error("The slug must contain at least one letter or number.");
    process.exitCode = 1;
    return;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    console.error("The date must use YYYY-MM-DD format.");
    process.exitCode = 1;
    return;
  }

  const displayName = positional.slice(1).join(" ").trim() || toTitleCase(slug);
  const targetDir = path.join(outputDir, `${date}-${slug}`);

  await fs.mkdir(outputDir, { recursive: true });
  await fs.mkdir(targetDir);

  const replacements = {
    "__DATE__": date,
    "__SLUG__": slug,
    "__NAME__": displayName,
  };

  const entries = await fs.readdir(templateDir, { withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile()).map((entry) => entry.name).sort();

  for (const file of files) {
    const sourcePath = path.join(templateDir, file);
    const targetPath = path.join(targetDir, file);
    let content = await fs.readFile(sourcePath, "utf8");

    for (const [token, value] of Object.entries(replacements)) {
      content = content.replaceAll(token, value);
    }

    await fs.writeFile(targetPath, content, "utf8");
  }

  console.log(`Created opportunity workspace: ${targetDir}`);
  for (const file of files) {
    console.log(`- ${path.join(targetDir, file)}`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
