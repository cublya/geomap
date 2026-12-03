import { expect, test } from "@playwright/test";

const STORIES = [
  "maps-choropleth--basic",
  "maps-choropleth--patterns",
  "layers-routes--multi-stop",
  "globe-globe--rotatable",
  "theming-presets--light",
  "theming-presets--dark",
  "theming-presets--outline-gap",
  "theming-presets--outline-raised",
  "theming-presets--none",
];

for (const id of STORIES) {
  test(`story ${id}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/iframe.html?id=${id}&viewMode=story`);
    await page.locator(".geomap").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    await expect(page).toHaveScreenshot(`${id}.png`);
  });
}
