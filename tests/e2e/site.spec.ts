import { expect, test } from "@playwright/test";

test.describe("Navigation, i18n PT/EN, and Curtain Drawer", () => {
  test("redirects root to /pt, switches language PT <-> EN, and handles drawer Esc & outside click", async ({
    page,
  }) => {
    const cspViolations: string[] = [];
    page.on("console", (msg) => {
      if (
        msg.type() === "error" &&
        msg.text().toLowerCase().includes("content security policy")
      ) {
        cspViolations.push(msg.text());
      }
    });

    await page.goto("/");
    await expect(page).toHaveURL(/\/pt$/);
    await expect(page.locator("h1")).toContainText(
      "Atoalhados feitos em Portugal."
    );

    // Verify SEO canonical & hreflang alternates
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.dsc-texteis.com/pt"
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="en"]')
    ).toHaveAttribute("href", "https://www.dsc-texteis.com/en");

    // Open navigation drawer and verify keyboard focusable menu links
    const openMenuBtn = page.getByRole("button", { name: "Abrir menu" });
    await openMenuBtn.click();
    await expect(openMenuBtn).toHaveAttribute("aria-expanded", "true");
    const firstDrawerLink = page
      .locator('aside[aria-label="Menu de navegação"] nav a')
      .first();
    await expect(firstDrawerLink).toHaveAttribute("tabindex", "0");
    await firstDrawerLink.focus();
    await expect(firstDrawerLink).toBeFocused();

    // Close drawer with Escape key
    await page.keyboard.press("Escape");
    await expect(openMenuBtn).toHaveAttribute("aria-expanded", "false");

    // Reopen drawer and close by clicking outside (foreground page on desktop) or close button on mobile
    await openMenuBtn.click();
    await expect(openMenuBtn).toHaveAttribute("aria-expanded", "true");
    const viewport = page.viewportSize();
    if (viewport && viewport.width >= 768) {
      await page.mouse.click(120, 300);
    } else {
      await page.getByRole("button", { name: "Fechar menu" }).click();
    }
    await expect(openMenuBtn).toHaveAttribute("aria-expanded", "false");

    // Switch language via footer PT / EN link
    await page.locator("footer").getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("h1")).toContainText(
      "Terry textiles made in Portugal."
    );

    // Navigate to core English routes
    await page.goto("/en/quem-somos");
    await expect(page.locator("h1")).toContainText(
      "Domingos Silva & Cunha, Lda."
    );
    await page.goto("/en/servicos");
    await expect(page.locator("h1")).toContainText("Confection services.");
    await page.goto("/en/qualidade-projetos");
    await expect(page.locator("h1")).toContainText(
      "More than a word, an intake of actions."
    );

    expect(cspViolations).toEqual([]);
  });
});

test.describe("GDPR Cookie Consent & Google Maps Facade", () => {
  test("blocks Google Maps & analytics before consent, supports reject & customize, and loads map on 1-click consent", async ({
    page,
  }) => {
    const blockedRequests: string[] = [];
    page.on("request", (req) => {
      const url = req.url();
      if (
        url.includes("google.com/maps") ||
        url.includes("maps.google.com") ||
        url.includes("/_vercel/insights") ||
        url.includes("/_vercel/speed-insights")
      ) {
        blockedRequests.push(url);
      }
    });

    await page.goto("/pt/contactos");

    // Cookie consent banner is visible with equal Accept / Reject options
    const dialog = page.getByRole("dialog", { name: "Preferências de cookies" });
    await expect(dialog).toBeVisible();
    const rejectBtn = dialog.getByRole("button", { name: "Rejeitar" });
    const acceptBtn = dialog.getByRole("button", { name: "Aceitar" });
    await expect(rejectBtn).toBeVisible();
    await expect(acceptBtn).toBeVisible();

    // Map iframe must NOT be mounted before consent
    await expect(page.locator('iframe[src*="google.com/maps"]')).toHaveCount(
      0
    );
    expect(blockedRequests).toEqual([]);

    // Reject all cookies
    await rejectBtn.click();
    await expect(dialog).toBeHidden();
    await expect(page.locator('iframe[src*="google.com/maps"]')).toHaveCount(
      0
    );

    // Reload preserves choice (banner stays hidden)
    await page.reload();
    await expect(dialog).toBeHidden();
    await expect(page.locator('iframe[src*="google.com/maps"]')).toHaveCount(
      0
    );

    // Footer "Gerir cookies" reopens preferences, Esc closes it
    await page.locator("footer").getByRole("button", { name: "Gerir cookies" }).click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    // 1-click Map Facade grants third-party consent and mounts PT map iframe
    await page
      .getByRole("button", { name: "Aceitar e carregar mapa" })
      .click();
    const ptIframe = page.locator('iframe[src*="google.com/maps"]');
    await expect(ptIframe).toHaveCount(1);
    await expect(ptIframe).toHaveAttribute("src", /hl=pt-PT/);

    // English contacts page loads EN map
    await page.goto("/en/contactos");
    const enIframe = page.locator('iframe[src*="google.com/maps"]');
    await expect(enIframe).toHaveCount(1);
    await expect(enIframe).toHaveAttribute("src", /hl=en/);
  });
});

test.describe("Contact Form Validation, Loading, Success & Error States", () => {
  test("validates fields, focuses first invalid input, shows loading spinner, handles success and server errors", async ({
    page,
  }) => {
    await page.goto("/pt/contactos");

    // Dismiss cookie banner so it doesn't obscure anything
    const rejectBtn = page
      .getByRole("dialog", { name: "Preferências de cookies" })
      .getByRole("button", { name: "Rejeitar" });
    if (await rejectBtn.isVisible()) {
      await rejectBtn.click();
    }

    const submitBtn = page.getByRole("button", { name: "Enviar" });

    // 1. Client-side validation on empty submit
    await submitBtn.click();
    await expect(page.locator("#nome")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#nome")).toBeFocused();
    await expect(page.locator("#nome-error")).toBeVisible();
    await expect(page.locator("#email-error")).toBeVisible();
    await expect(page.locator("#mensagem-error")).toBeVisible();
    await expect(page.locator("#rgpd-error")).toBeVisible();

    // Fill valid form fields
    await page.locator("#nome").fill("Maria Silva");
    await page.locator("#telefone").fill("+351 252 000 000");
    await page.locator("#email").fill("maria@example.com");
    await page.locator("#assunto").fill("Pedido de orçamento");
    await page
      .locator("#mensagem")
      .fill("Gostaria de solicitar informações sobre atoalhados para hotelaria.");
    await page.locator("#rgpd").check();

    // 2. Mock delayed 200 success response to assert loading state & reset
    await page.route("**/api/contact", async (route) => {
      await new Promise((r) => setTimeout(r, 250));
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          ok: true,
          message:
            "Mensagem enviada com sucesso. A equipa da DSC entrará em contacto brevemente.",
        }),
      });
    });

    await submitBtn.click();
    await expect(page.getByRole("button", { name: "A enviar..." })).toBeDisabled();
    await expect(page.getByRole("button", { name: "A enviar..." })).toHaveAttribute(
      "aria-busy",
      "true"
    );

    await expect(page.getByRole("status")).toContainText(
      "Mensagem enviada com sucesso."
    );
    await expect(page.locator("#nome")).toHaveValue("");
    await expect(page.locator("#email")).toHaveValue("");
    await expect(page.locator("#mensagem")).toHaveValue("");
    await expect(page.locator("#rgpd")).not.toBeChecked();

    // 3. Mock 500 error response
    await page.unroute("**/api/contact");
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          error: "Ocorreu um erro ao processar o pedido.",
        }),
      });
    });

    await page.locator("#nome").fill("Maria Silva");
    await page.locator("#email").fill("maria@example.com");
    await page
      .locator("#mensagem")
      .fill("Nova tentativa de envio de mensagem técnica.");
    await page.locator("#rgpd").check();
    await submitBtn.click();

    await expect(page.locator('form [role="alert"]')).toContainText(
      "Ocorreu um erro ao processar o pedido."
    );
  });
});

test.describe("Legacy 301/308 Redirects & Legal Pages", () => {
  test("redirects legacy URLs to their new PT/EN equivalents", async ({
    request,
  }) => {
    const cases: [string, string][] = [
      ["/quem-somos", "/pt/quem-somos"],
      ["/about", "/en/quem-somos"],
      ["/servicos.html", "/pt/servicos"],
      ["/politica-qualidade", "/pt/quem-somos#qualidade"],
      ["/projeto-de-descarbonizacao", "/pt/qualidade-projetos#descarbonizacao"],
      ["/html/contactos.html", "/pt/contactos"],
      ["/produtos", "/pt/servicos"],
    ];

    for (const [from, expectedLocation] of cases) {
      const res = await request.get(from, { maxRedirects: 0 });
      expect([301, 308]).toContain(res.status());
      expect(res.headers()["location"]).toBe(expectedLocation);
    }
  });

  test("renders complete privacy and cookies pages in PT and EN with zero CSP violations across all routes", async ({
    page,
  }) => {
    const cspViolations: string[] = [];
    page.on("console", (msg) => {
      if (
        msg.type() === "error" &&
        msg.text().toLowerCase().includes("content security policy")
      ) {
        cspViolations.push(msg.text());
      }
    });

    const routes = [
      "/pt/privacidade",
      "/en/privacidade",
      "/pt/cookies",
      "/en/cookies",
      "/pt/contactos",
      "/en/contactos",
    ];

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      const csp = response?.headers()["content-security-policy"] ?? "";
      expect(csp).toMatch(/'nonce-[^']+'/);
      expect(csp).not.toMatch(/script-src[^;]*'unsafe-inline'/);
    }

    await page.goto("/pt/privacidade");
    await expect(page.locator("h1")).toContainText("Política de Privacidade");
    await expect(page.locator("main")).toContainText("CNPD");

    await page.goto("/pt/cookies");
    await expect(page.locator("h1")).toContainText("Política de Cookies");
    await expect(page.locator("table")).toContainText("dsc_cookie_consent");

    await page.goto("/en/cookies");
    await expect(page.locator("h1")).toContainText("Cookie Policy");
    await expect(page.locator("table")).toContainText("Vercel Web Analytics");

    expect(cspViolations).toEqual([]);
  });
});
