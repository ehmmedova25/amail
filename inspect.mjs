import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/poct", { waitUntil: "load" });
await page.waitForTimeout(1000);

const info = await page.evaluate(() => {
  const nav = document.querySelector("nav.flex.w-\\[214px\\]") || document.querySelector('nav');
  const wrapper = nav?.parentElement;
  const items = Array.from(document.querySelectorAll("nav button"));
  return {
    wrapperRect: wrapper?.getBoundingClientRect(),
    navRect: nav?.getBoundingClientRect(),
    itemHeights: items.map(i => i.getBoundingClientRect().height),
    itemFontSize: items[0] ? getComputedStyle(items[0]).fontSize : null,
    composeBtnHeight: document.querySelector('button')?.getBoundingClientRect()?.height,
  };
});
console.log(JSON.stringify(info, null, 2));
await page.screenshot({ path: "insp-sidebar.png", clip: { x: 0, y: 0, width: 280, height: 550 } });
await browser.close();
