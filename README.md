# DSC Têxteis — Domingos Silva & Cunha, Lda.

Website institucional moderno da **DSC — Domingos Silva & Cunha, Lda.** (Roriz, Santo Tirso, Portugal), desenvolvido em **Next.js 16**, **React 19**, **Tailwind CSS v4** e **Framer Motion**, com suporte nativo bilingue (**PT / EN**).

## Estrutura do Projeto

```text
├── public/
│   ├── .well-known/security.txt
│   └── images/
│       ├── brand/       # Logótipos oficiais em WebP (claro e escuro)
│       ├── factory/     # Fotografias reais da unidade fabril DSC
│       ├── hero/        # Fotografia editorial principal
│       └── products/    # Fotografias editoriais das linhas de produto
└── src/
    ├── app/
    │   ├── layout.tsx, globals.css, icon.svg, not-found.tsx
    │   ├── manifest.ts, robots.ts, sitemap.ts
    │   └── [locale]/    # Rotas bilingues (/pt e /en)
    ├── components/
    │   ├── contact/     # Formulário e mapa interativo
    │   ├── home/        # Hero, Monografia Sticky, Lookbook, Serviços, Sustentabilidade
    │   ├── layout/      # Header adaptativo e Footer institucional
    │   ├── products/    # Explorador de catálogo com filtros e modal
    │   └── ui/          # Primitivas de animação, PageIntro, BackToTop
    ├── data/            # Dados oficiais da empresa, projetos UE e catálogo
    └── i18n/            # Locales e dicionário PT / EN
```

## Executar Localmente

```bash
cp .env.example .env.local
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) (redireciona automaticamente para `/pt`).

## Segurança, Email e Anti-Spam (Turnstile & Rate Limiting)

1. **Email (`/api/contact`)**:
   - Configura `RESEND_API_KEY` (preferido) ou `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` em `.env.local`.
   - Para testes locais sem credenciais de email, define `CONTACT_TEST_MODE="true"`.
2. **Cloudflare Turnstile**:
   - Em produção, cria um widget Turnstile (modo *Managed* ou *Invisible*) no painel da Cloudflare para `dsc-texteis.com` e define `NEXT_PUBLIC_TURNSTILE_SITE_KEY` e `TURNSTILE_SECRET_KEY`.
   - Em desenvolvimento local, utiliza as chaves oficiais de teste da Cloudflare (sempre passam):
     - `NEXT_PUBLIC_TURNSTILE_SITE_KEY="1x00000000000000000000AA"`
     - `TURNSTILE_SECRET_KEY="1x0000000000000000000000000000000AA"`
   - Para testar rejeição Turnstile em desenvolvimento, usa a site key `2x00000000000000000000AB`.
3. **Rate Limiting**:
   - Por omissão em desenvolvimento utiliza um fallback em memória (`5 pedidos / 10 minutos` por IP), que não é fiável em ambientes serverless.
   - Em produção, define `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN` para rate limiting distribuído.

## Comandos Úteis

```bash
npm run build   # Build de produção e pré-renderização estática
npm run lint    # Verificação ESLint
```

## Dados Institucionais

- **Empresa:** Domingos Silva & Cunha, Lda. (DSC Têxteis)
- **Morada:** Rua Quinta do Pinheiro, nº 74, 4795-512 Roriz, Santo Tirso, Portugal
- **Telefone:** +351 252 881 145 *(chamada para a rede fixa nacional)*
- **Email:** geral@dsc-texteis.com
- **Certificação:** ISO 9001
