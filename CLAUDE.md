# CLAUDE.md

Guidance for AI coding agents working in this repository.

## Project

Personal developer portfolio of Krzysztof Szkudlarek, live at https://www.krzszk.pl. GitHub-inspired dark theme.

- **Frontend:** Angular 21, standalone components, signals, OnPush, SCSS. Source in `src/app`. Static build: the app routes are prerendered at build time (`outputMode: static`, `app.routes.server.ts`) and hydrated in the browser. No server, no backend API. Code must run at build time too: guard browser-only work (`afterNextRender`, `isPlatformBrowser`) and fetch live data only in the browser.
- **Content:** all portfolio content (about, experience, projects, skills, certificates, education, contact) lives in `src/app/shared/data/portfolio.data.ts`, typed by `portfolio.model.ts`. It is served through `PortfolioService`, which returns it as an Observable (`of(...)`) like an API would. Components never import the data file directly, so a real endpoint later changes one place.
- **External data:** the GitHub contribution graph comes from a public third-party API (`environment.githubApiUrl`) through `GithubService`.
- **Hosting:** AWS, region `eu-north-1`, stack `portfolio-2026` defined in `infrastructure/cloudformation.yaml`: private S3 bucket, CloudFront with Origin Access Control, custom domain `www.krzszk.pl`, Route 53 hosted zone. A CloudFront Function 301-redirects the bare `krzszk.pl` to `www`. The ACM certificate is in `us-east-1` (CloudFront requires it) and is passed in as a parameter.
- **Language:** all site text, code, comments, tests and commit messages are in English.
- **Accessibility:** the site targets WCAG 2.1 AA. Keep the skip link, semantic HTML, `aria-*` labels on icon-only links and buttons, visible focus styles and sufficient contrast.
- **Roadmap:** `TODO.md`, local only and git-ignored. Tick items off and add newly found work there as tasks are done.
- **Costs:** the site runs on a near-zero budget. Always propose the cheapest solution that does the job (free tiers, pay-per-use, services already paid for) and recommend it first. Give the monthly cost of every paid option.

## Commands

- `npm start`: dev server on http://localhost:4200. The user often has one running already; reuse it.
- `npx ng build`: run after every code change and fix any errors and budget warnings before finishing.
- `npx ng test --watch=false`: Vitest unit tests. On Windows, run it from `C:\PROJECTS\portfolio_2026` with an uppercase drive letter.
- `npm run lint` (angular-eslint) and `npm run format:check` (Prettier) must pass; `npm run format` fixes formatting.
- `npm run backend:validate` (`sam validate --lint`) and `npm run backend:build` (`sam build`) are local and safe to run.
- `npm run backend:deploy` (`sam build && sam deploy`, settings in `infrastructure/samconfig.toml`) and `npm run deploy:frontend` (build, sync to S3, invalidate CloudFront) change the live site: the user runs them.

## Git workflow

- Never commit without the user's explicit approval for that commit. Replies like "continue", or "yes" to a different question, are not approval.
- Once approved, commit directly on `master` and push to `origin master`. Don't create branches.
- Write commit messages as Conventional Commits: `type(scope): summary` in the imperative, lowercase, no trailing period. Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`. Optional scopes: `infra`, `cv`, or a component name. Split unrelated changes into separate commits.
- Never commit `.claude/skills/` if it exists.
- **This repository is public** and recruiters may read the code and history. Nothing secret or account-specific may ever reach git: no AWS keys, tokens, passwords, private keys, AWS account ids or ARNs with an account id. A leaked value stays in the history even after a later commit removes it.
- Account-specific deploy settings live in the git-ignored `infrastructure/samconfig.toml`. Only `infrastructure/samconfig.example.toml`, with placeholders, is committed. Keep new account-specific values out of committed files the same way (read them from stack outputs or the git-ignored config).
- The pre-commit hook `.githooks/pre-commit` (enabled with `git config core.hooksPath .githooks`) blocks secret patterns, AWS account ids in ARNs and files such as `.env`, `*.pem`, `credentials*`, `samconfig.toml` and `.aws-sam/`. Never bypass it with `--no-verify`. If it reports something, unstage it, stop and tell the user.
- Before every commit, also read `git diff --cached` yourself for anything the hook can't catch (passwords, personal data, internal URLs). The public contact email and LinkedIn/GitHub links in `portfolio.data.ts` are intentional.

## Angular code

- If an Angular skill is installed (`angular-developer`), consult it before writing or reviewing Angular code.
- Keep the project's existing file naming: `*.component.ts|html|scss`, `*.service.ts`, `*.helper.ts`, `*.model.ts`, `*.data.ts`. Component classes have no `Component` suffix (`About`, `ProjectCard`).
- Every component uses `changeDetection: ChangeDetectionStrategy.OnPush`, `input()` / `output()` for bindings, and separate `templateUrl` / `styleUrl` files.
- Use `[class]` / `[class.x]` bindings instead of `NgClass`. Add styles only through classes, never `NgStyle` (see Styles).
- Use signals and `computed()` for derived state. Give every `computed()` an explicit type: `computed<Project[]>(() => ...)`. Convert service observables with `toSignal`; treat `undefined` as "loading" and show the shared `app-spinner`. Use `effect()` only to sync to outside APIs, never to copy state between signals.
- Routes are lazy-loaded with `loadComponent()` in `app.routes.ts`. Unknown paths (`**`) load the `not-found` page.
- Prefer `inject(DOCUMENT)` / `DOCUMENT.defaultView` over the `document` / `window` globals in new code.
- Put pure mapping or calculation logic in a `*.helper.ts` file beside the component, with a `*.helper.spec.ts` unit test (see `github-activity`).
- Write minimal to no comments. At most one short line where the reason isn't obvious; put longer explanations in the reply or the commit message.

## Component structure

- `src/app/pages/`: route-level components (`overview`, `experience-page`, `projects-page`, `not-found`). A page template only lists its sections in visual order; it has no other markup.
- `src/app/components/`: one folder per page section or layout part (`hero`, `about`, `experience`, `experience-roles`, `projects`, `project-list`, `project-case`, `skills`, `github-activity`, `qualifications`, `contact`, `page-header`, `navbar`, `status-bar`). Section components inject `PortfolioService` and pick their slice of the data with `computed()`.
- `src/app/shared/components/`: presentational UI used in two or more places (`window`, `browser-window`, `section-heading`, `prompt`, `project-cover`, `branch-pill`, `pr-badge`, `http-status`, `dependencies`, `contact-actions`, `glow-field`, `icon`, `spinner`). They take data only through `input()` and inject no services. When markup would repeat, extract a shared component instead of copying it.
- `src/app/shared/directives/`: attribute directives used in two or more places (`copy-email`: a mailto link that also copies the address).
- `src/app/shared/services/`: `PortfolioService` (content), `GithubService` (contributions API), `SeoService` (a `TitleStrategy` that sets the title, description, canonical and Open Graph tags per route). Fragment scrolling is the router's `anchorScrolling`, offset by the CSS `scroll-padding-top`.
- To add or change content, edit `portfolio.data.ts` and, if the shape changes, `portfolio.model.ts`. Don't hard-code content in templates.
- Icons are SVG files in `src/assets/icons/`; images in `src/assets/images/`. Add new icons as SVG files there; there is no icon font.

## Styles

- SCSS with BEM naming: `.block`, `.block__element`, `.block--modifier`, written with `&__` and `&--` nesting. One block per component, named after its selector without `app-` (`app-project-card` → `.project-card`). Don't style a child component's classes from the parent; give the child an input or a modifier instead.
- No styles in HTML: no `style="..."` attributes and no `[style.x]` / `[ngStyle]` for static styling. Switch styles with BEM modifier classes (`[class.block--active]`). Values that come from data and cannot be classes (the month `grid-column-start` in `github-activity`, `dateDotColor` in `experience`) are the exception.
- Never hard-code design values. Use the shared partials in `src/styles`, imported with relative paths:
  - `@use '../../../styles/variables' as *;`: colors (`$color-bg-primary`, `$color-text-link`, ...), typography (`$font-size-base`, `$font-weight-semibold`), spacing (`$spacing-base`, ...), radii, layout sizes, `$breakpoint-mobile`, `$transition-fast`.
  - `@use '../../../styles/mixins' as *;`: `mobile` (no raw `@media` widths), `card`, `section-container`, `button-secondary`, `flex-center`, `flex-between`.
  - Only 1px borders, 2px focus outlines and named component sizes (a variable at the top of the component file) stay literal.
- If a value is missing from the partials, add a variable or mixin there rather than writing a literal in a component.

## CV

- The source is `design-proposals/5-cv/cv.html` (git-ignored, local only). Edit the text there; it should match the experience and projects in `portfolio.data.ts`.
- There are two versions of the PDF, both printed from that file with headless Chrome or Edge by `node design-proposals/5-cv/build-cv.mjs` (also git-ignored; local and safe to run):
  - Public, without the phone number: `cv.html?web` → `public/Krzysztof_Szkudlarek_CV.pdf`, the file the site offers for download. This one is committed.
  - Private, with the phone number, for applications sent directly: `cv.html` → `design-proposals/5-cv/Krzysztof_Szkudlarek_CV.pdf`. Never copy it into `public/` or commit it.
- The script fails if a PDF has more than one page. The `.page` box hides overflow, so text that doesn't fit is clipped silently: open both PDFs and check that the last lines of each column are visible.
- Set `CHROME_PATH` if Chrome or Edge is not in its default location.

## Infrastructure

- The template is plain CloudFormation, deployed with the SAM CLI so the commands match the user's other projects. There are no Lambdas.
- `deploy:frontend` (`scripts/deploy-frontend.mjs`) reads `BucketName`, `CloudFrontDistributionId` and `CloudFrontURL` from the stack outputs. Don't rename those outputs without updating the script.
- Hashed `*.js` / `*.css` files are uploaded with a one-year immutable cache; everything else with `no-cache`. Old hashed files are kept so open tabs can still load lazy chunks.
- Routing: the CloudFront Function `ViewerRequestFunction` rewrites the known app routes to their prerendered page (`/experience` → `/experience/index.html`, 200). Any other missing path gets the client-only shell `index.csr.html` with status 404 through the custom error responses, and the app shows its not-found page. When you add or remove a route, update `app.routes.ts`, `app.routes.server.ts`, `APP_ROUTES` in the template and `public/sitemap.xml` together, then deploy the stack. CSP allows no inline scripts, so keep hydration without `withEventReplay()`.
- Deploying changes live AWS resources. Prepare templates and commands; the user runs or approves every deploy. Read-only AWS CLI calls (describe, get, list) are fine.
- Before the user applies a stack update, tell them to check the change set. Stop if any resource shows `Replacement: True`; replacing the bucket or distribution takes the site down.
- Never ask for or handle secrets (AWS access keys) in chat, code or git.

## Browser testing (Playwright)

- After testing, delete the `.playwright-mcp/` folder.
- Leave the Playwright browser open between tasks; don't close it.
- Check both the desktop layout and the mobile layout (below `$breakpoint-mobile`, 968px) after visual changes.
