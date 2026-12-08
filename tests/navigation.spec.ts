import { action, expect, test } from "./browser";

test("peta menuju detail dan paket terkait, serta tautan lihat semua penginapan", async ({ page, visit }, testInfo) => {
  await visit();
  await page.locator("#map-select").selectOption("holbung");
  await page.locator(".map-panel a").click();
  await expect(page.locator("main h1")).toHaveText("Bukit Holbung");
  const bookingLink = testInfo.project.use.hasTouch ? ".stickybook a" : ".split-layout aside a";
  await page.locator(bookingLink).click();
  await expect(page.locator("#summary h3")).toHaveText("Pagi di Holbung");
  await page.locator(".crumb a").click();
  await action(page, "home-type", "inap").click();
  await page.locator("#paket .text-link").click();
  await expect(page).toHaveURL(/\/packages\/inap$/);
  await expect(page.locator("main .tour-card")).toHaveCount(2);
});

test("tautan header, footer, dan navigasi ponsel membuka tujuan yang tepat", async ({ page, visit }) => {
  for (const area of ["header", "footer", ".bottomnav"]) {
    await visit();
    const hrefs = await page
      .locator(area + " a:visible")
      .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute("href")!))]);
    for (const href of hrefs) {
      await visit();
      await page
        .locator(area + ' a[href="' + href + '"]:visible')
        .first()
        .click();
      await expect
        .poll(() => {
          const url = new URL(page.url());
          return url.pathname + url.hash;
        })
        .toBe(href);
      if (href.includes("#")) await expect(page.locator("#" + href.split("#")[1])).toBeInViewport();
      if (area === ".bottomnav" && href === "/#peta")
        await expect(page.locator('.bottomnav a[href="/#peta"]')).toHaveClass(/active/);
    }
  }
});

test("menu perjalanan, tombol contoh dan dialog keyboard", async ({ page, visit }, testInfo) => {
  await visit();
  const menu = page.locator((testInfo.project.name === "ponsel" ? "header" : "footer") + " [data-act=menu]");
  await menu.click();
  const dialog = page.locator("dialog");
  const links = await dialog.locator("a").evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href")!));
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(menu).toBeFocused();
  for (const href of links) {
    await visit();
    await menu.click();
    await dialog.locator('a[href="' + href + '"]').click();
    await expect
      .poll(() => {
        const url = new URL(page.url());
        return url.pathname + url.hash;
      })
      .toBe(href);
    await expect(dialog).toBeHidden();
  }
  await visit("/system");
  for (const button of await page.locator("[data-act=sample]").all()) {
    await button.click();
    await expect(page.locator("#toast")).toHaveText("Contoh komponen");
  }
  await expect(page.getByRole("button", { name: "Disabled" })).toBeDisabled();
});

test("tautan prototipe lama, riwayat browser dan lewati ke konten", async ({ page, visit }) => {
  for (const [hash, href] of [
    ["#home/peta", "/#peta"],
    ["#packages/inap", "/packages/inap"],
    ["#detail/tomok", "/detail/tomok"],
    ["#system", "/system"],
    ["#booking/slow", "/booking/slow"],
  ]) {
    await visit("/" + hash);
    await expect
      .poll(() => {
        const u = new URL(page.url());
        return u.pathname + u.hash;
      })
      .toBe(href);
  }
  await page.locator("a.skip").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await expect(page.locator("#bookform")).toBeVisible();
  await expect(page).toHaveURL(/\/booking\/slow$/);
  await page.locator(".crumb a").click();
  await expect(page.locator("#searchform")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#bookform")).toBeVisible();
});
