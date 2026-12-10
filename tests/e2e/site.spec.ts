import { expect, test } from "@playwright/test";

test.describe("Navigation, i18n PT/EN, and Curtain Drawer", () => {
  test("detects Accept-Language on /, switches language PT <-> EN, and handles drawer Esc & outside click", async ({
    page,
    request,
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

    // Verify Accept-Language detection on / (en -> /en, pt -> /pt, fallback -> /pt)
    const rootEn = await request.get("/", {
      headers: { "accept-language": "en-US,en;q=0.9,pt;q=0.8" },
      maxRedirects: 0,
    });
    expect([307, 308]).toContain(rootEn.status());
    expect(rootEn.headers()["location"]).toMatch(/\/en$/);

    const rootPt = await request.get("/", {
      headers: { "accept-language": "pt-PT,pt;q=0.9,en;q=0.8" },
      maxRedirects: 0,
    });
    expect([307, 308]).toContain(rootPt.status());
    expect(rootPt.headers()["location"]).toMatch(/\/pt$/);

    const rootFallback = await request.get("/", {
      headers: { "accept-language": "fr-FR,fr;q=0.9" },
      maxRedirects: 0,
    });
    expect([307, 308]).toContain(rootFallback.status());
    expect(rootFallback.headers()["location"]).toMatch(/\/pt$/);

    await page.goto("/pt");
    await expect(page).toHaveURL(/\/pt$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt");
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
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("h1")).toContainText(
      "Terry textiles made in Portugal."
    );

    // Navigate to core English routes
    await page.goto("/en/quem-somos");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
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

test.describe("GDPR Cookie Preferences & Always-Visible Satellite Map", () => {
  test("does not auto-open cookie popup, blocks analytics before consent, allows opening preferences on /cookies, and renders localized Google Maps iframe", async ({
    page,
  }) => {
    const blockedRequests: string[] = [];
    page.on("request", (req) => {
      const url = req.url();
      if (
        url.includes("/_vercel/insights") ||
        url.includes("/_vercel/speed-insights")
      ) {
        blockedRequests.push(url);
      }
    });

    await page.goto("/pt/contactos");

    // Cookie consent banner does not auto-open on entry
    const dialog = page.getByRole("dialog", { name: "Preferências de cookies" });
    await expect(dialog).toBeHidden();

    // Analytics must NOT be loaded before consent
    expect(blockedRequests).toEqual([]);

    // PT satellite map iframe is always visible
    const ptIframe = page.locator('iframe[src*="google.com/maps"]');
    await expect(ptIframe).toHaveCount(1);
    await expect(ptIframe).toHaveAttribute("src", /hl=pt-PT/);

    // Preferences dialog remains accessible via the Cookies policy page
    await page.goto("/pt/cookies");
    await page
      .getByRole("button", { name: "Alterar preferências de cookies" })
      .click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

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

test.describe("Bloco B: SEO, Accessibility Focus Trap, Legal Footer & Resilience", () => {
  test("supports skip-to-content, real drawer focus trap, focus restoration, and query-preserving locale switcher", async ({
    page,
  }) => {
    const failedAssets: string[] = [];
    page.on("response", (res) => {
      if (res.status() >= 400 && !res.url().includes("/pagina-inexistente")) {
        failedAssets.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto("/pt/servicos?ref=b3");

    // 1. Skip link receives focus on first Tab and targets #main-content
    await page.keyboard.press("Tab");
    const skipLink = page.locator('a[href="#main-content"]');
    await expect(skipLink).toBeFocused();
    await expect(page.locator("main#main-content")).toHaveCount(1);

    // 2. Open drawer and verify initial focus inside dialog, Tab/Shift+Tab cycle, and focus restore on Esc
    const openMenuBtn = page.getByRole("button", { name: "Abrir menu" });
    await openMenuBtn.focus();
    await openMenuBtn.click();

    const drawerDialog = page.locator('#site-navigation-drawer[role="dialog"]');
    await expect(drawerDialog).toHaveAttribute("aria-modal", "true");
    await expect(drawerDialog).toHaveAttribute("aria-labelledby", "nav-drawer-title");

    const firstNavLink = drawerDialog.locator("nav a").first();
    await expect(firstNavLink).toBeFocused();

    // Shift+Tab from first item wraps to last focusable (Close button) inside dialog
    await page.keyboard.press("Shift+Tab");
    const closeBtn = drawerDialog.getByRole("button", { name: "Fechar menu" });
    await expect(closeBtn).toBeFocused();

    // Tab from last item wraps back to first item inside dialog
    await page.keyboard.press("Tab");
    await expect(firstNavLink).toBeFocused();

    // Escape closes drawer and restores focus to the opener button
    await page.keyboard.press("Escape");
    await expect(openMenuBtn).toHaveAttribute("aria-expanded", "false");
    await expect(openMenuBtn).toBeFocused();

    // 3. Footer language switcher preserves subroute + query string
    const footerEnLink = page
      .locator("footer")
      .getByRole("link", { name: "English" });
    await expect(footerEnLink).toHaveAttribute("href", "/en/servicos?ref=b3");
    await footerEnLink.click();
    await expect(page).toHaveURL(/\/en\/servicos\?ref=b3$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    // 4. Mandatory Portuguese legal footer links (Livro de Reclamações & TRIAVE RAL)
    const livroLink = page
      .locator("footer")
      .locator('a[href="https://www.livroreclamacoes.pt/inicio"]');
    await expect(livroLink).toHaveAttribute("target", "_blank");
    await expect(livroLink).toHaveAttribute("rel", /noopener/);

    const ralLink = page
      .locator("footer")
      .locator('a[href="https://www.triave.pt/"]');
    await expect(ralLink).toHaveAttribute("target", "_blank");
    await expect(ralLink).toHaveAttribute("rel", /noopener/);

    // 5. Qualidade & Projetos renders PDF download links & EU fund slots with zero 404 image requests
    await page.goto("/pt/qualidade-projetos");
    await expect(
      page.locator('a[href="/docs/certificado-iso-9001.pdf"]')
    ).toHaveCount(1);
    await expect(
      page.locator('a[href="/docs/ficha-descarbonizacao.pdf"]')
    ).toHaveCount(1);
    await expect(
      page.locator('a[href="/docs/ficha-qualificacao-1447.pdf"]')
    ).toHaveCount(1);
    await expect(
      page.locator('a[href="/docs/ficha-internacionalizacao-012955.pdf"]')
    ).toHaveCount(1);
    await expect(page.locator("[data-expected-logo]")).toHaveCount(4);
    const fundImgs = page.locator("[data-expected-logo] img");
    await expect(fundImgs).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await fundImgs.nth(i).scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          fundImgs.nth(i).evaluate((el: HTMLImageElement) => el.naturalWidth)
        )
        .toBeGreaterThan(0);
    }

    expect(failedAssets).toEqual([]);
  });

  test("serves SEO endpoints, PWA manifest icons, OG image, and bilingual 404 pages", async ({
    request,
    page,
  }) => {
    // Sitemap with lastmod & hreflang
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("<lastmod>");
    expect(sitemapXml).toContain('hreflang="x-default"');

    // Manifest with #FFFFFF colors and 192/512 PNG icons
    const manifestRes = await request.get("/manifest.webmanifest");
    expect(manifestRes.status()).toBe(200);
    const manifest = await manifestRes.json();
    expect(manifest.background_color).toBe("#FFFFFF");
    expect(manifest.theme_color).toBe("#FFFFFF");
    const iconSizes = manifest.icons.map((i: { sizes: string }) => i.sizes);
    expect(iconSizes).toContain("192x192");
    expect(iconSizes).toContain("512x512");

    // OG image, Apple icon, and PWA icons
    for (const imgPath of [
      "/opengraph-image",
      "/apple-icon.png",
      "/images/icons/icon-192.png",
      "/images/icons/icon-512.png",
    ]) {
      const res = await request.get(imgPath);
      expect(res.status()).toBe(200);
      expect(res.headers()["content-type"]).toContain("image/png");
    }

    // Bilingual 404 pages
    const pt404 = await page.goto("/pt/pagina-inexistente");
    expect(pt404?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("Página não encontrada.");

    const en404 = await page.goto("/en/non-existent-page");
    expect(en404?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("Page not found.");
  });
});
