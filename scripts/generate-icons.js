const { createCanvas } = require("canvas");
const fs = require("fs");
const path = require("path");

const sizes = {
  "icon-16x16.png": 16,
  "icon-32x32.png": 32,
  "icon-48x48.png": 48,
  "icon-192x192.png": 192,
  "icon-512x512.png": 512,
  "apple-icon.png": 180,
};

function generateIcon(size, filename) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  const padding = size * 0.08;
  const cornerRadius = size * 0.18;

  // Background with rounded corners
  ctx.beginPath();
  ctx.moveTo(padding + cornerRadius, padding);
  ctx.lineTo(size - padding - cornerRadius, padding);
  ctx.quadraticCurveTo(size - padding, padding, size - padding, padding + cornerRadius);
  ctx.lineTo(size - padding, size - padding - cornerRadius);
  ctx.quadraticCurveTo(size - padding, size - padding, size - padding - cornerRadius, size - padding);
  ctx.lineTo(padding + cornerRadius, size - padding);
  ctx.quadraticCurveTo(padding, size - padding, padding, size - padding - cornerRadius);
  ctx.lineTo(padding, padding + cornerRadius);
  ctx.quadraticCurveTo(padding, padding, padding + cornerRadius, padding);
  ctx.closePath();

  // Gradient background - purple/violet theme matching portfolio
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, "#7A3C92");    // Deep purple
  gradient.addColorStop(0.5, "#915EFF");  // Violet (main brand color)
  gradient.addColorStop(1, "#AD59A3");    // Pink purple
  ctx.fillStyle = gradient;
  ctx.fill();

  // Subtle inner glow/highlight
  const innerGradient = ctx.createRadialGradient(
    size * 0.3, size * 0.3, 0,
    size * 0.5, size * 0.5, size * 0.6
  );
  innerGradient.addColorStop(0, "rgba(255, 255, 255, 0.15)");
  innerGradient.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = innerGradient;
  ctx.fill();

  // Code brackets decoration (subtle)
  if (size >= 48) {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
    ctx.lineWidth = size * 0.02;
    ctx.lineCap = "round";

    // Left bracket <
    const bracketSize = size * 0.12;
    const bracketX = size * 0.18;
    const bracketY = size * 0.5;
    ctx.beginPath();
    ctx.moveTo(bracketX + bracketSize, bracketY - bracketSize);
    ctx.lineTo(bracketX, bracketY);
    ctx.lineTo(bracketX + bracketSize, bracketY + bracketSize);
    ctx.stroke();

    // Right bracket >
    const bracketX2 = size * 0.82;
    ctx.beginPath();
    ctx.moveTo(bracketX2 - bracketSize, bracketY - bracketSize);
    ctx.lineTo(bracketX2, bracketY);
    ctx.lineTo(bracketX2 - bracketSize, bracketY + bracketSize);
    ctx.stroke();
  }

  // Main text "JT" with shadow
  const fontSize = size * 0.42;
  ctx.font = `bold ${fontSize}px "Arial Black", "Helvetica Neue", Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Text shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
  ctx.fillText("JT", size / 2 + size * 0.015, size / 2 + size * 0.02);

  // Main text with gradient
  const textGradient = ctx.createLinearGradient(
    size * 0.3, size * 0.3,
    size * 0.7, size * 0.7
  );
  textGradient.addColorStop(0, "#FFFFFF");
  textGradient.addColorStop(1, "#E8E8FF");
  ctx.fillStyle = textGradient;
  ctx.fillText("JT", size / 2, size / 2);

  // Save the image
  const buffer = canvas.toBuffer("image/png");
  fs.writeFileSync(
    path.join(__dirname, "../public/images/icons", filename),
    buffer
  );
}

function generateFavicon() {
  // Generate a 32x32 favicon and convert to ICO format
  const size = 64;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  const padding = size * 0.06;
  const cornerRadius = size * 0.16;

  // Background with rounded corners
  ctx.beginPath();
  ctx.moveTo(padding + cornerRadius, padding);
  ctx.lineTo(size - padding - cornerRadius, padding);
  ctx.quadraticCurveTo(size - padding, padding, size - padding, padding + cornerRadius);
  ctx.lineTo(size - padding, size - padding - cornerRadius);
  ctx.quadraticCurveTo(size - padding, size - padding, size - padding - cornerRadius, size - padding);
  ctx.lineTo(padding + cornerRadius, size - padding);
  ctx.quadraticCurveTo(padding, size - padding, padding, size - padding - cornerRadius);
  ctx.lineTo(padding, padding + cornerRadius);
  ctx.quadraticCurveTo(padding, padding, padding + cornerRadius, padding);
  ctx.closePath();

  // Gradient background
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, "#7A3C92");
  gradient.addColorStop(0.5, "#915EFF");
  gradient.addColorStop(1, "#AD59A3");
  ctx.fillStyle = gradient;
  ctx.fill();

  // Inner glow
  const innerGradient = ctx.createRadialGradient(
    size * 0.3, size * 0.3, 0,
    size * 0.5, size * 0.5, size * 0.6
  );
  innerGradient.addColorStop(0, "rgba(255, 255, 255, 0.15)");
  innerGradient.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = innerGradient;
  ctx.fill();

  // Text
  const fontSize = size * 0.45;
  ctx.font = `bold ${fontSize}px "Arial Black", "Helvetica Neue", Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
  ctx.fillText("JT", size / 2 + 1, size / 2 + 1);

  // Main text
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText("JT", size / 2, size / 2);

  // Save as PNG (will be converted to ICO manually or use as-is)
  const buffer = canvas.toBuffer("image/png");
  fs.writeFileSync(
    path.join(__dirname, "../src/app/favicon.png"),
    buffer
  );
  console.log("Generated favicon.png (use a converter for .ico if needed)");
}

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, "../public/images/icons");
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate all icons
Object.entries(sizes).forEach(([filename, size]) => {
  generateIcon(size, filename);
  console.log(`Generated ${filename} (${size}x${size})`);
});

// Generate favicon
generateFavicon();

console.log("\n✅ All icons generated successfully!");
console.log("\nIcon files created:");
console.log("  - public/images/icons/icon-16x16.png");
console.log("  - public/images/icons/icon-32x32.png");
console.log("  - public/images/icons/icon-48x48.png");
console.log("  - public/images/icons/icon-192x192.png");
console.log("  - public/images/icons/icon-512x512.png");
console.log("  - public/images/icons/apple-icon.png");
console.log("  - src/app/favicon.png");
