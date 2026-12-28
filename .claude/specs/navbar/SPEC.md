# Navbar Spec

**Desktop reference:** `.claude/design-references/desktop-home-page.png` (1440px wide, navbar region only)

**Mobile reference:** `.claude/design-references/mobile-home-page.png` (top navbar region, mobile layout)

**Scope:** The site-wide navbar at the top of the home page, desktop and mobile. Hero, cards, trailers and footer are out of scope.

## Routes

| Link | Route |
|------|-------|
| Home | `/` |
| Movies | `/movies` |
| Theatres | `/theatres` |
| Releases | `/releases` |

Log In links to `/login`.

## Layout

### Desktop (reference: 1440px)

The navbar is one row, overlaid on the hero image with no solid background. Measured positions are from the scaled reference, so they are approximate:

| Zone | Position (approx.) | Contents |
|------|--------------------|----------|
| Left | x 116–261, y 33–63 | Logo |
| Centre | x 523–921, y 20–73 | Nav pill |
| Right | x 1114–1282, y 25–69 | Search icon, Log In button |

- Navbar height: about 100px.
- Content spans about x 116 to 1282. Confirm the container width and margins before building.
- Items are vertically centred on one line.

### Mobile

- Navbar height: about 72px.

The mobile reference shows a single row:

- Left: logo.
- Right: search icon, Log In button, hamburger menu icon.
- The nav pill is replaced by the hamburger menu icon.
- The row sits over the hero, with no solid background.

## Elements

### Logo
- Use the SVG at `@src/QuickShow.Web/wwwroot/assets/logo.svg`.
- Acts as a link to `/`.

### Nav pill (desktop only)
- Pill-shaped container, fully rounded ends.
- Background: dark, semi-transparent grey with a subtle lighter border, with a frosted/blurred glass effect.
- Four links, in order: Home, Movies, Theatres, Releases.
- Link text: white, semibold, about 14–15px, single line.
- The current page's link is highlighted. Use `accent custom property` which is set in `@src/QuickShow.Web/wwwroot/app.css(:root)` .

### Icons
- Source: **Bootstrap Icons** (https://icons.getbootstrap.com).
- Icons used:
  - Search: `search`
  - Hamburger menu: `list`
  - Close (modal): `x lg`
- Rendered at about 20px, with `fill="currentColor"` so they inherit the white text colour.
- Provided by the `Blazicons.Bootstrap` NuGet package (the `bootstrap` package contains no icons); do not use a CDN link or local copies of the SVGs.

### Hamburger menu (mobile only)
- Bootstrap `list` icon, about 20px, on the right of the row.
- Opens the mobile menu. Show a modal at `top-right` corner of the screen with the same style as it was for the nav pill but make it less rounded at corner not fully rounded.

### Search icon
- Bootstrap `search` icon, about 20px.
- Sits to the left of the Log In button on desktop and mobile.
- Clicking it opens the search modal (see below).

### Search modal
- Opens on screen over the page.
- Blurs everything behind it, with a dark translucent overlay.
- Closes with a close control (Bootstrap `x lg`), the Escape key, or a click on the backdrop.
- Contains a focused search input and a close button. Search logic and results are not implemented yet.

### Log In button
- Pill-shaped, filled with the `accent` custom propery color, `white` text.
- Text: semibold, about 14px.
- Size: about 115px × 44px at 1440px wide. Smaller on mobile.
- Navigates to the login route `/login`.

## Behaviour

- **Sticky:** the navbar stays fixed at the top while scrolling, on desktop and mobile.
- **Active link:** the nav link matching the current route is highlighted using `accent` color.
- **Search:** clicking the search icon opens the search modal with a blurred backdrop.
- **Responsive:** the layout switches to the mobile layout at the breakpoint `1020px max-width`.

## Colours

| Token | Estimate | Used for |
|-------|----------|----------|
| Accent | ~`#F84565` | Active Links, Log In button |
| Text primary | `#FFFFFF` | Links, logo text, icons |
| Nav pill background | dark grey, ~60–70% opacity | Nav pill |

Define these as CSS custom properties on `:root`, as the project's theming rules require. The project uses vanilla CSS.

## Typography

- Font: geometric sans-serif, similar to Outfit. Prefer Inter font (From Google fonts).
- Logo: bold. Nav links: semibold. Log In: semibold.

## Out of scope

- Login flow and user menu after login.
- Dropdowns or mega-menus.

## Acceptance criteria

### Desktop
- [ ] Navbar is about 100px tall and overlays the hero with no solid background.
- [ ] Logo, nav pill and right cluster are placed as in the desktop reference.
- [x] Nav pill has four links in order: Home, Movies, Theatres, Releases.
- [x] Home links to `/`, Movies to `/movies`, Theatres to `/theatres`, Releases to `/releases`.
- [x] The link for the current route is highlighted with the `accent` bgcolor and `white` text.
- [x] Nav pill has a dark translucent background with a subtle border and blur effect.
- [x] Search icon is the Bootstrap `search` icon and sits to the left of the Log In button.
- [x] Log In button is a red-pink pill with white semibold text.
- [x] Logo uses `src/QuickShow.Web/wwwroot/assets/logo.svg` and links to `/`.

### Mobile
- [x] Row shows logo (left), and search icon, Log In button and hamburger icon (right).
- [x] Nav pill is not shown; the Bootstrap `list` hamburger icon is shown instead.
- [x] Layout matches the mobile reference.

### Sticky
- [x] Navbar stays fixed at the top while scrolling on desktop.
- [x] Navbar stays fixed at the top while scrolling on mobile.
- [x] Navbar content stays readable over the page content behind it.

### Search modal
- [x] Clicking the search icon opens the modal.
- [x] Everything behind the modal is blurred.
- [x] Modal closes via the Bootstrap `x lg` close control.
- [x] Modal closes when Escape is pressed.
- [x] Modal closes when the backdrop is clicked.
- [x] Page behind the modal cannot be scrolled while it is open.

### Responsive
- [x] Layout switches between desktop and mobile at 1020px (mobile layout at `max-width: 1020px`).
- [x] No horizontal page scroll at phone width, with a 16px side gutter.
- [x] All navbar controls remain usable at phone width.
