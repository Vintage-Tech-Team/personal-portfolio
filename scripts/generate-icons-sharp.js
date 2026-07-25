const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const svgPath = path.join(__dirname, "../public/images/icons/icon.svg");
const iconsDir = path.join(__dirname, "../public/images/icons");

const sizes = [
  { name: "icon-16x16.png", size: 16 },
  { name: "icon-32x32.png", size: 32 },
  { name: "icon-48x48.png", size: 48 },
  { name: "icon-192x192.png", size: 192 },
  { name: "icon-512x512.png", size: 512 },
  { name: "apple-icon.png", size: 180 },
];

async function generateIcons() {
  console.log("Generating icons from SVG...\n");

  for (const { name, size } of sizes) {
    const outputPath = path.join(iconsDir, name);

    await sharp(svgPath)
      .resize(size, size)
      .png()
      .toFile(outputPath);

    console.log(`✓ Generated ${name} (${size}x${size})`);
  }

  // Also generate favicon.ico equivalent (32x32 PNG)
  const faviconPath = path.join(__dirname, "../src/app/favicon.ico");
  await sharp(svgPath)
    .resize(32, 32)
    .png()
    .toFile(faviconPath.replace(".ico", ".png"));

  // Copy SVG as favicon for modern browsers
  fs.copyFileSync(svgPath, path.join(__dirname, "../src/app/icon.svg"));

  console.log("\n✅ All icons generated successfully!");
}

generateIcons().catch(console.error);
