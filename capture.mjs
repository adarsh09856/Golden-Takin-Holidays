import puppeteer from "puppeteer";

async function run() {
  const section = process.argv[2] || "all";
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();

  // Set localStorage so the popup does not block section screenshots
  await page.goto("http://localhost:8080/", { waitUntil: "domcontentloaded" });
  await page.evaluate(() => {
    localStorage.setItem("gth_promo_popup_dismissed_v1", String(Date.now() + 86400000));
  });

  // 1440px desktop
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://localhost:8080/", { waitUntil: "networkidle0" });
  await page.screenshot({ path: `screenshot-1440-${section}.png`, fullPage: false });

  // 390px mobile
  await page.setViewport({ width: 390, height: 844 });
  await page.goto("http://localhost:8080/", { waitUntil: "networkidle0" });
  await page.screenshot({ path: `screenshot-390-${section}.png`, fullPage: false });

  await browser.close();
  console.log(`Screenshots for ${section} captured successfully!`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
