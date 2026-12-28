# Plan: Responsive sticky navbar

## Context
`.claude/specs/navbar/spec.md` defines the site navbar (desktop and mobile references in `.claude/design-references/`). The app is still the Blazor template: no navbar, no `:root` variables (although the spec expects `accent` there), default Helvetica font, white background, and only the `/` page. The goal is a navbar that meets the spec's acceptance criteria.

All paths below are under `src/QuickShow.Web/` unless they start with `.claude/`.

## Decisions
- **Icons:** `Blazicons.Bootstrap` (chosen by you). The `bootstrap` NuGet package named in the spec contains no icons.
- **Search modal:** a focused search input and close button, with no search logic (chosen by you).
- **No interactive render mode.** `Navbar` renders statically and uses native `<dialog>` + `showModal()` with a small script. This gives Escape, focus trapping and a blurrable `::backdrop` without a SignalR circuit.
- **Readability when sticky:** a fixed header with a top-to-transparent dark gradient, so there is no solid bar.

## Steps

0. Copy this plan to `.claude/plans/01-navbar.md` (plan mode only allowed writing it outside the repo).

1. **Package:** `dotnet add package Blazicons.Bootstrap` (4.1.7). Add `@using Blazicons` to `Components/_Imports.razor`.

2. **`Components/App.razor`**
   - Add Google Fonts preconnect links and Inter (400, 600, 700).
   - Add `<script src="@Assets["Components/Layout/Navbar.razor.js"]"></script>` after `blazor.web.js`.

3. **`wwwroot/app.css`**
   - Add `:root` variables: `--accent: #F84565`, `--text-primary: #fff`, `--page-bg: #09090b`, `--glass-bg: rgb(255 255 255 / .1)`, `--glass-border: rgb(255 255 255 / .2)`, `--nav-height: 100px`.
   - Replace the Helvetica rule with Inter, also setting `--bs-body-font-family` (Bootstrap CSS is already loaded).
   - Give the body a dark background and light text, so the white navbar is visible without the hero.
   - Add `html:has(dialog[open]) { overflow: hidden; }` for scroll lock.

4. **New `Components/Layout/Navbar.razor`**
   - `<header>`: logo link to `/` (`@Assets["assets/logo.svg"]`, `alt="QuickShow"`), desktop `<nav>` pill, then the right cluster.
   - Right cluster: search button (`BootstrapIcon.Search`), Log In link to `/login`, menu button (`BootstrapIcon.List`).
   - `<dialog id="nav-menu">`: the same four links, stacked.
   - `<dialog id="nav-search">`: labelled `<input type="search" autofocus>` and close button (`BootstrapIcon.XLg`).
   - Links use `NavLink` (`Match="NavLinkMatch.All"` for Home). One link array in `@code` drives both lists.
   - Icon-only buttons get `aria-label`. Open and close buttons use `data-dialog-open="id"` / `data-dialog-close`.
   - Use `qs-` class names to avoid Bootstrap's `.navbar` and `.nav-link` styles.

5. **New `Components/Layout/Navbar.razor.css`**
   - Header: `position: fixed`, height `--nav-height`, grid `1fr auto 1fr` so the pill is centred, content capped at about 1166px.
   - Pill: fully rounded, `--glass-bg`, `--glass-border`, `backdrop-filter: blur()`.
   - Active link: `--accent` background with white text. `NavLink` and `Blazicon` render inside child components, so these rules need `::deep`.
   - Icons 20px. Log In about 115×44px.
   - Menu dialog: top-right, pill styling with about 16px radius, transparent backdrop.
   - Search dialog: `::backdrop` dark translucent with blur.
   - `@media (max-width: 1020px)`: hide the pill, show the menu button, 16px gutters.
   - `@media (max-width: 380px)`: shrink the logo and gaps so the row fits at 320px.

6. **New `Components/Layout/Navbar.razor.js`** (classic script, event delegation on `document` so it survives enhanced navigation)
   - `data-dialog-open` calls `showModal()`.
   - `data-dialog-close`, a backdrop click (`event.target` is the dialog) or a menu link click closes it.
   - Close open dialogs on `Blazor.addEventListener('enhancedload', …)`, and close the menu when the viewport goes above 1020px.

7. **`Components/Layout/MainLayout.razor`:** add `<Navbar />` above `<main>`. The navbar overlays content, so no top padding for Home. Heading-only pages get a `.content-offset` class (`padding-top: var(--nav-height)`).

8. **Placeholder pages** in `Components/Pages/`: `Movies`, `Theatres`, `Releases`, `Login` (title and `<h1>` only), so links resolve and active state can be checked. Give `Home.razor` some tall filler so sticky behaviour is testable; the hero stays out of scope.

9. **Update the spec** to match: icon source, breakpoint 1020px in the Responsive criteria, search modal contents, and remove the answered open questions.

## Verification
- `dotnet build` with no warnings or errors, then `dotnet watch --project src/QuickShow.Web`.
- `curl` each of `/`, `/movies`, `/theatres`, `/releases`, `/login`: expect 200, with the `active` class on the matching link.
- In a browser, at 1440px, 1021px, 1020px, 390px and 320px:
  - Compare with the reference images; check there is no horizontal scroll.
  - Scroll: the navbar stays fixed.
  - Search: opens, input is focused, background is blurred and does not scroll; closes by X, Escape and backdrop.
  - Menu: opens top-right, and closes after picking a link.
  - Navigate between pages, then reopen both dialogs.
- If no browser automation is available, I will say which of these visual checks were not run.
- Tick the spec's acceptance criteria only for items actually verified.
