import { action, expect, test } from "./browser";

test("pencarian mempertahankan pilihan ketika bahasa atau tema diganti", async ({ page, visit }) => {
  await visit();
  const search = page.locator("#searchform");
  await search.locator("[name=dest]").selectOption("tomok");
  await search.locator("[name=date]").fill("2034-08-12");
  await search.locator("[name=guests]").selectOption("7");
  for (const name of ["language", "theme"]) {
    await action(page, name).click();
    await expect(search.locator("[name=dest]")).toHaveValue("tomok");
    await expect(search.locator("[name=guests]")).toHaveValue("7");
    await expect(search.locator("[name=date]")).toHaveValue("2034-08-12");
  }
  await search.locator("button").click();
  await expect(page.locator(".filter-note")).toHaveText(/2 options.*12 Aug 2034.*7 guests/);
  await expect(action(page, "reset-dest")).toHaveText("Tomok ×");
  await action(page, "duration", 2).click();
  await expect(page.locator(".empty")).toBeVisible();
  await action(page, "reset-all").click();
  await expect(page.locator(".tour-card")).toHaveCount(3);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle("Trip collection · Toba Escape");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("semua destinasi pencarian, filter durasi, dan urutan harga", async ({ page, visit }) => {
  const results = {
    all: 3,
    samosir: 3,
    waterfall: 1,
    holbung: 2,
    tomok: 2,
    tuktuk: 2,
    parapat: 2,
    beach: 2,
    tele: 2,
  };
  for (const [id, count] of Object.entries(results)) {
    await visit();
    await page.locator("#searchform [name=dest]").selectOption(id);
    await page.locator("#searchform button").click();
    await expect(page.locator("main .tour-card")).toHaveCount(count);
    if (id !== "all") {
      await action(page, "reset-dest").click();
      await expect(page.locator("main .tour-card")).toHaveCount(3);
    }
  }
  for (const kind of ["inap", "paket"]) {
    await action(page, "catalog-type", kind).click();
    await expect(page).toHaveURL(new RegExp("/packages/" + kind + "$"));
    const price = page.locator(".price-line strong");
    for (const order of ["low", "high", "featured"]) {
      await page.locator("#sort").selectOption(order);
      const values = (await price.allTextContents()).map((value) => Number(value.replace(/\D/g, "")));
      const sorted = [...values].sort((a, b) => (order === "low" ? a - b : b - a));
      if (order !== "featured") expect(values).toEqual(sorted);
    }
  }
  for (const days of [2, 3, 4]) {
    await action(page, "duration", days).click();
    await expect(page.locator(".tour-card .image-pill")).toHaveText(days + "D" + (days - 1) + "N");
  }
  await action(page, "duration", "all").click();
  await expect(page.locator(".tour-card")).toHaveCount(3);
});

test("kelima penawaran sampai konfirmasi, termasuk harga kamar dan validasi kontak", async ({
  page,
  visit,
}) => {
  for (const [id, kind, price] of [
    ["slow", "paket", 1450000],
    ["ridge", "paket", 850000],
    ["caldera", "paket", 2350000],
    ["baystay", "inap", 450000],
    ["hillstay", "inap", 625000],
  ] as const) {
    await visit("/packages/" + kind);
    await page.locator('.tour-card a[href="/booking/' + id + '"]').click();
    const form = page.locator("#bookform");
    const field = (name: string) => form.locator('[name="' + name + '"]');
    await field("date").fill("2001-01-01");
    await field("fullname").fill("x");
    await field("email").fill("invalid");
    await form.locator("button").click();
    await expect(form.locator("[aria-invalid=true]")).toHaveCount(4);
    await field("phone").fill("abc");
    await field("email").focus();
    await expect(page.locator("#e-phone")).toHaveText("Periksa nomor WhatsApp.");
    await field("date").fill("2034-08-12");
    await field("guests").selectOption("3");
    if (kind === "inap") await field("units").selectOption("4");
    const total = price * (kind === "inap" ? 8 : 3);
    await expect(page.locator(".summary-total")).toHaveText(
      "Rp " + new Intl.NumberFormat("id-ID").format(total),
    );
    await field("fullname").fill("Tamu Uji");
    await field("email").fill("qa@example.com");
    await field("phone").fill("08000000000");
    await action(page, "language").click();
    await expect(field("fullname")).toHaveValue("Tamu Uji");
    await expect(field("date")).toHaveValue("2034-08-12");
    await action(page, "language").click();
    await form.locator("button").click();
    await expect(page.locator(".success h1")).toHaveText("Simulasi selesai.");
    await expect(page.locator(".success")).toContainText("3 tamu");
    await page.locator(".success a").click();
    await expect(page.locator("#searchform")).toBeVisible();
  }
});

test("newsletter menampilkan kesalahan dan konfirmasi simulasi", async ({ page, visit }) => {
  await visit();
  const input = page.locator("#newsform input"),
    button = page.locator("#newsform button");
  for (const email of ["", "salah"]) {
    await input.fill(email);
    await button.click();
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#news-status")).toHaveText("Masukkan alamat email yang valid.");
  }
  await input.fill("qa@example.com");
  await button.click();
  await expect(input).toHaveValue("");
  await expect(page.locator("#news-status")).toContainText("berhasil disimulasikan");
});
