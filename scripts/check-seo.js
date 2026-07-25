const fs = require("fs");
const path = require("path");

// Check if sitemap exists and is valid
function checkSitemap() {
  try {
    const sitemapPath = path.join(process.cwd(), "public", "sitemap.xml");
    const content = fs.readFileSync(sitemapPath, "utf8");
    if (content.includes("<?xml") && content.includes("<urlset")) {
      console.log("✅ Sitemap is valid");
    } else {
      console.log("❌ Sitemap might be invalid");
    }
  } catch (error) {
    console.log("❌ Sitemap check failed:", error.message);
  }
}

// Check if robots.txt exists and is valid
function checkRobots() {
  try {
    const robotsPath = path.join(process.cwd(), "public", "robots.txt");
    const content = fs.readFileSync(robotsPath, "utf8");
    if (content.includes("User-agent:") && content.includes("Sitemap:")) {
      console.log("✅ robots.txt is valid");
    } else {
      console.log("❌ robots.txt might be invalid");
    }
  } catch (error) {
    console.log("❌ robots.txt check failed:", error.message);
  }
}

// Check if manifest.json exists and is valid
function checkManifest() {
  try {
    const manifestPath = path.join(process.cwd(), "public", "manifest.json");
    const content = fs.readFileSync(manifestPath, "utf8");
    const manifest = JSON.parse(content);
    if (manifest.name && manifest.icons) {
      console.log("✅ manifest.json is valid");
    } else {
      console.log("❌ manifest.json might be invalid");
    }
  } catch (error) {
    console.log("❌ manifest.json check failed:", error.message);
  }
}

// Check if required meta tags exist in layout.tsx
function checkMetaTags() {
  try {
    const layoutPath = path.join(process.cwd(), "src", "app", "layout.tsx");
    const content = fs.readFileSync(layoutPath, "utf8");
    const requiredTags = [
      "description",
      "viewport",
      "theme-color",
      "og:title",
      "og:description",
      "og:image",
      "twitter:card",
      "twitter:title",
      "twitter:description",
      "twitter:image",
    ];

    const missingTags = requiredTags.filter((tag) => !content.includes(tag));
    if (missingTags.length === 0) {
      console.log("✅ All required meta tags are present");
    } else {
      console.log("❌ Missing meta tags:", missingTags.join(", "));
    }
  } catch (error) {
    console.log("❌ Meta tags check failed:", error.message);
  }
}

// Check if icon files exist
function checkIcons() {
  try {
    const iconsDir = path.join(process.cwd(), "public", "images", "icons");
    const requiredIcons = [
      "icon-192x192.png",
      "icon-512x512.png",
      "apple-icon.png",
    ];

    const missingIcons = requiredIcons.filter(
      (icon) => !fs.existsSync(path.join(iconsDir, icon))
    );

    if (missingIcons.length === 0) {
      console.log("✅ All required icons are present");
    } else {
      console.log("❌ Missing icons:", missingIcons.join(", "));
    }
  } catch (error) {
    console.log("❌ Icons check failed:", error.message);
  }
}

// Run all checks
function runChecks() {
  console.log("🔍 Running SEO checks...\n");
  checkSitemap();
  checkRobots();
  checkManifest();
  checkMetaTags();
  checkIcons();
  console.log("\n✨ SEO checks completed!");
}

runChecks();
