import { action, actionValues, expect, test } from "./browser";

test("sampul, rel kartu, itinerary dan pilihan paket", async ({ page, visit }) => {
  await visit();
  for (const [step, index] of [
    [1, 2],
    [1, 3],
    [1, 1],
    [-1, 3],
  ]) {
    await action(page, "hero", step).click();
    await expect(page.locator(".hero-index small")).toHaveText("0" + index + " / 03");
  }
  for (const rail of ["dest-rail", "food-rail"]) {
    const list = page.locator("#" + rail);
    const overflow = await list.evaluate((el) => el.scrollWidth > el.clientWidth);
    await action(page, "rail", rail + "|1").click();
    if (overflow) await expect.poll(() => list.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await action(page, "rail", rail + "|-1").click();
    await expect.poll(() => list.evaluate((el) => el.scrollLeft)).toBe(0);
  }
  for (const days of [2, 3, 4]) {
    await action(page, "plan", days).click();
    await expect(page.locator("#plan-days .dayrow")).toHaveCount(days);
  }
  for (const kind of ["inap", "paket"]) {
    await action(page, "home-type", kind).click();
    await expect(page.locator("#home-tours .tour-card")).toHaveCount(kind === "inap" ? 2 : 3);
    await expect(page.locator("#paket .text-link")).toHaveAttribute("href", "/packages/" + kind);
  }
});

test("dialog aktivitas, budaya, makanan, galeri, kontak dan kredit", async ({ page, visit }) => {
  await visit();
  const dialog = page.locator("dialog");
  for (const name of ["activity", "story", "food", "gallery", "social", "contact", "credits"]) {
    for (const value of await actionValues(page, name)) {
      await action(page, name, value).click();
      await expect(dialog).toBeVisible();
      await expect(dialog.locator("h2")).not.toBeEmpty();
      if (name === "gallery") {
        const index = Number(value),
          size = 6,
          counter = dialog.locator(".dlgnav span");
        await action(page, "gal-move", 1).click();
        await expect(counter).toHaveText(((index + 1) % size) + 1 + " / 6");
        await action(page, "gal-move", -1).click();
        await page.keyboard.press("ArrowLeft");
        await expect(counter).toHaveText(((index + size - 1) % size) + 1 + " / 6");
        await page.keyboard.press("ArrowRight");
        await expect(counter).toHaveText(index + 1 + " / 6");
      }
      if (name === "credits") {
        const urls = await dialog
          .locator("a")
          .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href")))]);
        expect(urls).toHaveLength(42);
      }
      await action(page, "close").click();
      await expect(dialog).toBeHidden();
    }
  }
  await action(page, "activity", "kayak").click();
  await dialog.locator(".btn").click();
  await expect(page).toHaveURL(/\/packages\/paket$/);
  await expect(dialog).toBeHidden();
});

test("setiap pin merespons pada titik tengah, dropdown dan filter tetap sinkron", async ({ page, visit }, testInfo) => {
  await visit("/#peta");
  for (const category of ["all", "alam", "budaya", "danau"]) {
    await action(page, "map-filter", category).click();
    const ids = await actionValues(page, "pin");
    for (const id of ids) {
      const pin = action(page, "pin", id);
      // Click the marker center, even when two destinations are very close together.
      const center = { position: { x: 22, y: 22 } };
      if (testInfo.project.use.hasTouch) await pin.tap(center);
      else await pin.click(center);
      await expect(page.locator("#map-select")).toHaveValue(id);
      await expect(pin).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(".map-panel a")).toHaveAttribute("href", "/detail/" + id);
    }
    for (const id of ids.reverse()) {
      await page.locator("#map-select").selectOption(id);
      await expect(page.locator(".map-dot.selected")).toHaveAttribute("data-val", id);
    }
  }
});

test("delapan destinasi dapat dibuka dari kartu, lalu ditemukan kembali di peta", async ({ page, visit }) => {
  await visit();
  const ids = await page
    .locator(".dest-card")
    .evaluateAll((cards) => cards.map((card) => card.getAttribute("href")!.split("/").pop()!));
  expect(ids).toHaveLength(8);
  for (const id of ids) {
    const card = page.locator('.dest-card[href="/detail/' + id + '"]');
    const name = await card.locator("h3").innerText();
    await card.click();
    await expect(page.locator("main h1")).toHaveText(name);
    for (const value of await actionValues(page, "activity")) {
      await action(page, "activity", value).click();
      await expect(page.locator("dialog")).toBeVisible();
      await action(page, "close").click();
    }
    await action(page, "locate", id).click();
    await expect(page).toHaveURL(/\/#peta$/);
    await expect(page.locator("#map-select")).toHaveValue(id);
    await expect(page.locator("#peta")).toBeInViewport();
  }
});
