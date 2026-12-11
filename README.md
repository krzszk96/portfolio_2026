# Portfolio 2026

**Live: [www.krzszk.pl](https://www.krzszk.pl)**

A GitHub-inspired developer portfolio built with Angular 21 and hosted on AWS. All content comes from one typed data file, the infrastructure is defined as code, and the site targets WCAG 2.1 AA.

![Portfolio overview page](docs/screenshot.png)

## Lighthouse

| | Performance | Accessibility | Best Practices | SEO |
|---|:---:|:---:|:---:|:---:|
| Desktop | 99 | 100 | 100 | 100 |
| Mobile | 88 | 100 | 100 | 100 |

Lighthouse 12 on `https://www.krzszk.pl/`, December 2026, median of three runs (mobile performance 88–92). Desktop LCP 0.9 s; mobile LCP 3.1 s on Lighthouse's simulated slow 4G, CLS ≤ 0.02. Pages are prerendered, so content is in the HTML before Angular boots.

## Tech Stack

- **Framework:** Angular 21: standalone components, Signals, OnPush change detection, lazy-loaded routes
- **Styling:** SCSS with BEM, shared variables and mixins
- **Build:** Vite via `@angular/build`, production budgets configured
- **Testing:** Vitest
- **Hosting:** AWS: S3, CloudFront, CloudFront Functions, Route 53, ACM, defined with AWS SAM

## Architecture

```mermaid
flowchart LR
    user([Visitor]) --> dns[Route 53<br/>krzszk.pl]
    dns --> cf[CloudFront<br/>HTTPS, HTTP/2, IPv6]
    cf --> fn[CloudFront Function<br/>bare domain → www<br/>app routes → prerendered pages]
    cf -- Origin Access Control --> s3[(Private S3 bucket<br/>Angular build)]
    browser([Browser]) -. contribution graph .-> gh[GitHub contributions API]
```

- The bucket is private. CloudFront reads it through Origin Access Control, so the files are reachable only through the CDN.
- A CloudFront Function redirects `krzszk.pl` to `www.krzszk.pl` (301) and serves the prerendered page for each app route. Any other missing path returns a real 404 with the app's not-found page.
- Hashed `*.js` / `*.css` files are cached for a year; `index.html` and other unhashed files are revalidated on every request.

### Source layout

```
src/
├── app/
│   ├── components/       # Page sections and layout (navbar, hero, GitHub activity, contact, ...)
│   ├── pages/            # Route-level pages (lazy loaded), including the 404 page
│   ├── shared/
│   │   ├── components/   # Reusable presentational UI (window, browser window, glow field, ...)
│   │   ├── data/         # Typed portfolio content and its model
│   │   └── services/     # PortfolioService, GithubService
│   ├── app.config.ts     # Providers (router, http)
│   ├── app.routes.ts     # Lazy-loaded route definitions
│   └── app.ts            # Root component
├── environments/         # Environment-specific config
├── styles/               # Global SCSS variables & mixins
└── index.html
infrastructure/           # CloudFormation template and SAM config
scripts/                  # Frontend deploy script
```

### Key Patterns

- **Data-driven content:** `portfolio.data.ts` is the single source of content, served through `PortfolioService` as an Observable, so a real API would change one place.
- **Signals everywhere:** `input()`, `signal()`, `computed()` and `toSignal()` for reactive state, with OnPush on every component.
- **Service → Helper → Component** separation: pure mapping logic lives in tested helper functions (see the GitHub activity feature).
- **BEM SCSS** with shared mixins and variables, no hard-coded design values.
- **Accessibility (WCAG 2.1 AA):** skip link, semantic landmarks, labelled links, keyboard-friendly mobile menu (Escape closes it and focus is managed), and a screen-reader table for the contribution graph.

## Getting Started

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build
npm test           # unit tests (Vitest)
```

## Deployment (AWS SAM CLI)

The infrastructure lives in `infrastructure/cloudformation.yaml`. Stack name, region and parameters are in `infrastructure/samconfig.toml`, which is git-ignored because it holds account-specific values. To set it up, copy `infrastructure/samconfig.example.toml` to `infrastructure/samconfig.toml` and fill in your ACM certificate ARN (us-east-1) and its DNS validation record.

```bash
npm run backend:validate   # sam validate --lint
npm run backend:build      # sam build
npm run backend:deploy     # sam build + sam deploy (shows the change set and asks before applying)
npm run deploy:frontend    # ng build, sync to S3 with cache headers, invalidate CloudFront
```

Requires the AWS CLI and SAM CLI configured for the account. `deploy:frontend` reads the bucket and distribution ID from the stack outputs.

### Secret scanning

The repository is public, so a pre-commit hook blocks AWS keys, tokens, private keys, AWS account ids and files such as `.env` or `samconfig.toml`. Enable it once per clone:

```bash
git config core.hooksPath .githooks
```

## Environment Configuration

Environment files are located in `src/environments/`:

- `environment.ts` — development config
- `environment.prod.ts` — production config

Configuration includes the GitHub username and the API URL for the contribution graph.

## Project Structure Decisions

| Decision | Rationale |
|----------|-----------|
| No NgModules | Angular 21 standalone components — simpler, tree-shakeable |
| Signal inputs over @Input | Modern reactive API, better type inference |
| OnPush everywhere | Signals + OnPush = optimal change detection |
| BEM + SCSS variables | Scalable CSS without runtime overhead |
| Helper functions (pure) | Testable mapping logic, separated from framework |
| Lazy routes | Smaller initial bundle, each page loads on demand |
| Infrastructure as code (SAM) | Reproducible hosting, reviewed through change sets |

## License

© Krzysztof Szkudlarek. All rights reserved. The code is public to show how the site is built; please don't reuse the content or design as your own portfolio.
