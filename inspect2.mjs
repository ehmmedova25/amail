import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/poct", { waitUntil: "load" });
await page.waitForTimeout(1000);

const info = await page.evaluate(() => {
  const wrapper = document.querySelectorAll("div.shrink-0.border")[0];
  const composeBtn = wrapper?.querySelector("button");
  const navItems = wrapper?.querySelectorAll("nav button");
  return {
    wrapperRect: wrapper?.getBoundingClientRect(),
    composeBtnRect: composeBtn?.getBoundingClientRect(),
    itemRects: navItems ? Array.from(navItems).map(i => i.getBoundingClientRect()) : [],
  };
});
console.log(JSON.stringify(info, null, 2));
await page.screenshot({ path: "insp-sidebar2.png", clip: { x: 0, y: 0, width: 280, height: 560 } });
await browser.close();
