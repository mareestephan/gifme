const fs = require("fs/promises");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const ANIMATIONS_DIR = path.join(ROOT, "assets", "animations");
const MANIFEST_PATH = path.join(ANIMATIONS_DIR, "manifest.json");
const ALLOWED_EXTENSIONS = new Set([".gif", ".png", ".apng", ".webp"]);

async function generateManifest() {
  const entries = await fs.readdir(ANIMATIONS_DIR, { withFileTypes: true });

  const files = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => ALLOWED_EXTENSIONS.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));

  const manifest = {
    generatedAt: new Date().toISOString(),
    count: files.length,
    files,
  };

  await fs.writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(`Generated ${MANIFEST_PATH} with ${files.length} files.`);
}

generateManifest().catch((error) => {
  console.error("Failed to generate animation manifest.");
  console.error(error);
  process.exitCode = 1;
});
