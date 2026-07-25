const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");

async function generateImages() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Set viewport for OG image (1200x630)
  await page.setViewport({ width: 1200, height: 630 });
  await page.goto(
    `file:${path.join(__dirname, "../public/images/seo/og-template.html")}`
  );
  await page.screenshot({
    path: path.join(__dirname, "../public/images/seo/og-image.jpg"),
    type: "jpeg",
    quality: 90,
  });

  // Set viewport for Twitter image (1200x1200)
  await page.setViewport({ width: 1200, height: 1200 });
  await page.screenshot({
    path: path.join(__dirname, "../public/images/seo/twitter-image.jpg"),
    type: "jpeg",
    quality: 90,
  });

  await browser.close();
  console.log("OG and Twitter images generated successfully!");
}

generateImages().catch(console.error);
