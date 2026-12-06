import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";
import { hasLocalCredentials, withLocalWorkspace } from "./local-workspace";

const topics = [
  ["today", "/today", "/tasks"],
  ["calendar", "/week", "/month", "/events"],
  ["organization", "/schedules", "/categories", "/templates"],
  ["focus", "/focus"],
  ["reminders", "/reminders"],
  ["progress", "/history", "/statistics"],
  ["search", "/search"],
  ["settings", "/settings"],
  ["data", "/data"],
] as const;

const copy = {
  es: {
    goal: "Mi curso",
    customize: "Personalizar mi espacio",
    tour: "Ver guía rápida",
    first: "Captura tu primera tarea",
    second: "Planifica tu semana",
    third: "Reserva tiempo para concentrarte",
    next: "Siguiente",
    enter: "Entrar en Planora",
    entry: "Guía rápida de Planora",
    title: "Aprende a usar Planora",
    topics: "Temas de ayuda",
    help: "Ayuda",
    more: "Más",
    demo: "Practicar en la demo pública",
    capture: "Captura rápida",
    example: "Leer mañana a las 18:00",
    task: "Leer",
  },
  en: {
    goal: "My studies",
    customize: "Customize my space",
    tour: "See quick tour",
    first: "Capture your first task",
    second: "Plan your week",
    third: "Set aside time to focus",
    next: "Next",
    enter: "Enter Planora",
    entry: "Quick guide to Planora",
    title: "Learn to use Planora",
    topics: "Help topics",
    help: "Help",
    more: "More",
    demo: "Practise in the public demo",
    capture: "Quick capture",
    example: "Read tomorrow at 6 pm",
    task: "Read",
  },
} as const;

test.use({ timezoneId: "Europe/Madrid" });

test("the guide uses the private response policy in both languages", async ({
  request,
  page,
}) => {
  for (const locale of ["es", "en"]) {
    const response = await request.get(`/${locale}/help`, { maxRedirects: 0 });
    expect(response.headers()["cache-control"]).toContain("no-store");
    expect(response.headers()["content-security-policy"]).toMatch(/'nonce-/);
    await page.goto(`/${locale}/help`);
    await expect(page).toHaveURL(new RegExp(`/${locale}/login(?:\\?|$)`));
  }
});

for (const locale of ["es", "en"] as const) {
  test(`new users can finish onboarding and reopen the help guide (${locale})`, async ({
    page,
    context,
    baseURL,
  }, info) => {
    test.setTimeout(120_000);
    test.skip(
      !hasLocalCredentials,
      "Disposable local integration account required",
    );
    const text = copy[locale];
    const help = `/${locale}/help`;
    const today = `/${locale}/today`;
    if (info.project.name !== "chromium")
      await page.setViewportSize({ width: 320, height: 780 });
    await withLocalWorkspace(
      context,
      baseURL,
      async (db) => {
        await page.goto(today);
        const dialog = page.getByRole("dialog");
        await expect(dialog.getByRole("heading")).toBeFocused();
        await page.keyboard.press("Escape");
        await expect(dialog).toBeVisible();
        await dialog
          .getByRole("button", { name: new RegExp(text.goal) })
          .click();
        await dialog
          .getByRole("button", { name: new RegExp(text.customize) })
          .click();
        await dialog
          .getByRole("button", { name: new RegExp(text.tour) })
          .click();
        await expect(
          dialog.getByRole("heading", { name: text.first }),
        ).toBeFocused();
        await dialog
          .getByRole("button", { name: new RegExp(text.next) })
          .click();
        await expect(
          dialog.getByRole("heading", { name: text.second }),
        ).toBeFocused();
        await dialog
          .getByRole("button", { name: new RegExp(text.next) })
          .click();
        await expect(
          dialog.getByRole("heading", { name: text.third }),
        ).toBeFocused();
        await dialog.getByRole("button", { name: text.enter }).click();
        await expect(dialog).toBeHidden();

        const main = page.getByRole("main");
        await main.getByRole("link", { name: text.entry, exact: true }).click();
        await expect(page).toHaveURL(help);
        await expect(
          main.getByRole("heading", { name: text.title, level: 1 }),
        ).toBeVisible();
        await expect(
          main.getByRole("link", { name: text.demo }),
        ).toHaveAttribute("href", `/${locale}/demo`);
        const menu = main.getByRole("navigation", { name: text.topics });
        await expect(menu.getByRole("link")).toHaveCount(topics.length);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        const axe = await new AxeBuilder({ page })
          .include("#main-content")
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(axe.violations).toEqual([]);

        for (const [topic, ...paths] of topics) {
          const section = main.locator(
            `section[aria-labelledby="guide-${topic}"]`,
          );
          const links = section.getByRole("link");
          await expect(links).toHaveCount(paths.length);
          for (const [index, path] of paths.entries())
            await expect(links.nth(index)).toHaveAttribute(
              "href",
              `/${locale}${path}`,
            );
        }

        const captureTopic = menu.locator('a[href="#guide-today"]');
        await captureTopic.focus();
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL(help + "#guide-today");
        await main
          .locator('section[aria-labelledby="guide-today"]')
          .getByRole("link")
          .first()
          .click();
        await expect(page).toHaveURL(today);
        const input = main.getByRole("textbox", {
          name: text.capture,
          exact: true,
        });
        await input.fill(text.example);
        await expect(
          main.getByRole("region", { name: text.capture }).getByRole("status"),
        ).toContainText("18:00");
        await input.press("Enter");
        await expect(input).toHaveValue("");
        const saved = await db
          .from("tasks")
          .select("title, start_time")
          .eq("title", text.task)
          .single();
        expect(saved.error).toBeNull();
        expect(saved.data?.start_time).toBe("18:00:00");

        if (info.project.name !== "chromium")
          await page
            .locator(".mobile-nav")
            .getByRole("link", { name: text.more, exact: true })
            .click();
        else await page.goto(`/${locale}/more`);
        await main
          .getByRole("link", { name: new RegExp("^" + text.help) })
          .click();
        await expect(page).toHaveURL(help);
        await expect(
          main.getByRole("heading", { name: text.title, level: 1 }),
        ).toBeVisible();
      },
      { prepare: false },
    );
  });
}
