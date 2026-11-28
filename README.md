# Project Website – Tom DevTech

Personal portfolio at [tom-devtech.com](https://tom-devtech.com/). React 19, TypeScript, Tailwind CSS 4 and Vite, hosted on GitHub Pages. The domain is registered with Namecheap.

## Development

```bash
npm ci --legacy-peer-deps
npm run dev      # local dev server
npm run lint
npm run build    # output in dist/
npm run preview  # serve the production build locally
```

## Architecture

The site is a static single-page application. There is no backend, no database, no login and no form: everything the browser needs is built once and served as static files. This keeps the attack surface small and the hosting free.

### Runtime

```mermaid
flowchart LR
    B[Browser] -->|HTTPS only| P[GitHub Pages<br/>static files]
    B -.->|DNS lookup| N[Namecheap DNS<br/>tom-devtech.com]
    P --> H["index.html<br/>+ CSP meta tag"]
    H --> A["assets/*.js, *.css, *.woff2<br/>(app, styles, fonts)"]
    B -->|on click only| X[GitHub, LinkedIn,<br/>Linktree, mailto]
```

- **One HTML entry point.** `index.html` loads the bundled JavaScript, CSS and the self-hosted fonts (IBM Plex Sans and Mono). Nothing is loaded from third-party servers.
- **Client-side routing.** React Router renders `/`, `/imprint`, `/dataSec` and a 404 page. GitHub Pages only serves files, so the build copies `index.html` to `imprint/index.html`, `dataSec/index.html` and `404.html`. That way every route answers directly and unknown paths end up in the app's 404 page.
- **State.** The only state is the language (DE/EN). It is kept in React context and stored in `localStorage` under the key `language`; it never leaves the browser.

### Source structure

```mermaid
flowchart TD
    I[index.tsx<br/>fonts, global CSS] --> APP[App.tsx<br/>router, layout]
    APP --> LC[LanguageContext<br/>DE/EN + localStorage]
    APP --> NAV[Navbar] & FOOT[Footer]
    APP --> HOME[HomePage]
    APP --> LEGAL[ImPrint / DataSec<br/>via LegalPage]
    APP --> NF[NotFound]
    HOME --> HERO[Hero] & ABOUT[About<br/>+ code window] & EXP[Experience] & PROJ[Projects<br/>carousel] & CON[Contact]
    PROJ --> PD[data/projects.ts<br/>validation] --> PJ[(data/projects.json)]
    CON & LEGAL --> CT[(data/contact.ts)]
    NAV & FOOT & LEGAL --> TR[(translations.ts)]
```

```
src/
  index.tsx               entry point, font imports
  index.css               design tokens (colours, fonts, radii) and shared classes
  App.tsx                 routes and scroll handling
  components/
    Navbar, Footer        layout
    Hero, About,          homepage sections
    Experience, Projects,
    Contact
    LegalPage             shared layout for imprint and privacy policy
    imprint, dataSec      legal texts (German binding, English translation)
    NotFound              404 page (noindex)
    icons                 inline SVG icons
  context/LanguageContext language switch
  data/
    projects.json         project list for the carousel (single source)
    projects.ts           typed, validated access to projects.json
    contact.ts            email, address, LinkedIn (single source for contact and legal pages)
  translations/           shared UI strings
public/                   CNAME, favicon, robots.txt, sitemap.xml
scripts/update-projects.mjs
.github/                  workflows, Dependabot
```

**Design rules.** Colours, fonts and radii are defined once as tokens in `src/index.css` (`@theme`). Components use only these tokens, no scattered hex values. All text colours meet WCAG AA contrast on the page backgrounds; the values are noted in the file.

### Content: projects

`src/data/projects.json` is the only source for the carousel. The order in the file is the order on the site; only entries with `"show": true` are displayed. Each entry has `repo` (repository name under `tomdevtech`), `tags` (keys from `TAG_LABELS` in `src/data/projects.ts`) and `de`/`en` texts.

`projects.ts` validates every entry before it is rendered: the repository name must match GitHub's naming rules (no `.` or `..`), the link is always built as `https://github.com/tomdevtech/<repo>`, unknown tags are dropped and incomplete entries are skipped instead of breaking the page.

### Build and deployment

```mermaid
flowchart LR
    PR[Pull request] --> CC[Code Check<br/>audit, lint, type check, build]
    M[Push to main] --> B[Build job<br/>read-only token]
    B -->|audit, lint, build,<br/>check output| ART[(dist artifact)]
    ART --> D[Deploy job<br/>write token, no npm]
    D --> GP[gh-pages branch] --> PAGES[GitHub Pages]
```

- **Code Check** (`codecheck.yml`) runs on every pull request and push to `main`: `npm ci`, `npm audit --audit-level=high`, ESLint, TypeScript and the production build.
- **Deploy** (`deploy.yml`) is split into two jobs. The build job installs dependencies and builds with a read-only token, so third-party packages never run next to a token that can write to the repository. Only the deploy job gets write access, and it runs no npm code. It publishes `dist/` to the `gh-pages` branch.
- The build step checks that the route copies and `404.html` exist and that no source maps were produced.
- **Dependabot** proposes weekly updates for npm packages and GitHub Actions.

### Project update workflow

```mermaid
flowchart LR
    T[Manual start<br/>Actions tab] --> S[update-projects.mjs]
    S -->|list public repos,<br/>read READMEs| GH[GitHub API]
    S -->|texts for new repos| GM[GitHub Models]
    S -->|validated JSON only| PJ[(projects.json)]
    PJ --> PR[Pull request] -->|review texts, set show| MG[Merge] --> DEP[Deploy]
```

`Update Projects` (`update-projects.yml`) compares `projects.json` with the public repositories. Entries for deleted, private or archived repositories are removed. For new repositories with a README it asks GitHub Models for short German and English texts.

The README is treated as data: the model output is checked (valid JSON, length limits, markup stripped), with the repository description as fallback, and is written only as JSON strings that React renders as plain text. New projects stay hidden unless the `show_new` option is selected. Nothing is deployed directly; every change arrives as a pull request.

One-time setting for this: *Settings → Actions → General → Workflow permissions → "Allow GitHub Actions to create and approve pull requests"*. Pull requests opened by the workflow do not trigger the code check automatically (a GitHub limitation); the deploy workflow still lints and builds after the merge.

### Security

| Layer | Measures |
| --- | --- |
| Client | No secrets, no tokens, no user input processed. Only the language choice is stored locally. |
| Transport | HTTPS enforced in the GitHub Pages settings. HSTS and other response headers cannot be set on GitHub Pages. |
| Content | Content Security Policy as a `<meta>` tag (`default-src 'self'`, no inline scripts or styles, `object-src 'none'`, `form-action 'none'`), injected by `vite.config.ts` at build time. Referrer policy `strict-origin-when-cross-origin`. External links use `rel="noreferrer"`. No `dangerouslySetInnerHTML`. |
| Build | Source maps disabled. Lockfile committed, `npm ci` in CI, `npm audit` in every pipeline, Dependabot updates. |
| CI/CD | Least-privilege tokens per job, `persist-credentials: false`, no `${{ }}` expressions inside shell scripts, write access only where no third-party code runs. |
| Repository | `.env*` ignored. No secrets in the history. |

Not applicable for a static site: authentication, sessions, database, file uploads, payments, server-side rate limiting.

## Search engines

`public/robots.txt` allows indexing and points to `public/sitemap.xml`. Update `lastmod` in the sitemap when the legal pages change. The 404 page sets `noindex`.

## License

MIT, see [LICENSE](LICENSE).
