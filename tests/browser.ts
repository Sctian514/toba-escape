import { expect, test as base, type Page } from "@playwright/test";

export const test = base.extend<{ visit: (path?: string) => Promise<void> }>({
  visit: async ({ page }, use) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await use(async (path = "/") => {
      await page.goto(path);
      await expect(page.locator("body")).toHaveClass(/js-ready/);
    });
    expect(errors).toEqual([]);
  },
});

export const action = (page: Page, name: string, value?: string | number) =>
  page
    .locator('[data-act="' + name + '"]' + (value === undefined ? "" : '[data-val="' + value + '"]'))
    .filter({ visible: true })
    .first();

export async function actionValues(page: Page, name: string) {
  return page
    .locator('[data-act="' + name + '"]')
    .evaluateAll((elements) => elements.map((el) => el.getAttribute("data-val")!));
}

export { expect };
