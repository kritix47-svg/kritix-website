# KriTix Website Brand Notes

## Brand Modes

The site currently has two visual modes that share the same layout, assets, typography, buttons, sections, motion, and content. The toggle changes CSS theme variables and mode-specific filters.

## Night Hype

Night Hype is the default dark gaming brand.

- Background: black tactical base with blue and gold glow.
- Main background stack: `#000000`, `#0b0b0c`, radial blue `rgba(61, 84, 126, 0.32)`, radial gold `rgba(149, 127, 91, 0.22)`.
- Panels: dark glass using `rgba(15, 15, 16, 0.86)` and `#111111`.
- Primary text: `#ffffff`.
- Muted text: `#dbd9d7`.
- Brand gold: `#957f5b`.
- Light brand gold: `#b39f79`.
- Blue accent: `#3d547e`.
- Slate accent: `#1f2a3f`.
- Header: translucent black `rgba(0, 0, 0, 0.72)`.
- Logo: white KriTix mark and wordmark using the explicit white assets.
- Locked tabs: clean shaded overlay and lower shadow so they feel blocked while text stays sharp.
- Top store action uses a compact cart-only Spring Store control matching the theme toggle height.
- Signed-in state uses a small green status dot plus role pill beside the account name.

## Day Tactical

Day Tactical is the light brand mode.

- Background: warm off-white tactical base with gold grid and subtle blue/gold glow.
- Main background stack: `#f7f5ef`, `#efebe2`, `#ffffff`, radial blue `rgba(61, 84, 126, 0.14)`, radial gold `rgba(149, 127, 91, 0.2)`.
- Panels: white or warm glass using `rgba(255, 255, 255, 0.88)` and `#ffffff`.
- Primary text: `#111111`.
- Muted text: `#3b3a38`.
- Soft text: `#66605a`.
- Border: `rgba(0, 0, 0, 0.16)`.
- Header: warm translucent `rgba(248, 245, 239, 0.78)`.
- Logo: black KriTix mark and wordmark using the explicit black assets.
- Top store action uses the same compact cart-only control as Night Hype.
- Dark support cards stay dark in Day Tactical, but their text uses lighter brand colours:
  - Support gold text: `#d2bd8d`.
  - Support heading/button/badge text: `#f6f1e6`.
  - Support paragraph text: `#d8d0bf`.
- Locked tabs stay lighter than Night Hype but use the same no-blur shaded overlay language so users can tell they are blocked.

## Theme Switching

The theme toggle is in the top bar beside the Spring Store button.

- `script.js` runs `setTheme(theme)`.
- Dark mode removes the `light-theme` class from `body`.
- Day mode adds `light-theme` to `body`.
- Images with `data-dark-src` and `data-light-src` swap to the correct black or white brand asset.
- The toggle state is stored in `localStorage` as `kritixTheme`.
- On reload, the saved theme is restored.
- The toggle label changes between `Night` and `Day`.
- The toggle `aria-pressed` value changes for accessibility.

## Motion

Both modes use the same motion system.

- Particle canvas background.
- Slow grid drift.
- Floating hero K mark.
- Moving game-logo banner.
- Reveal-on-scroll section animation.
- Button and card hover transitions.
- Branded Discord live widget with theme-aware panels and unchanged member avatars.
- Premium homepage motion includes hero status tiles, richer clip cards, official merch framing, and collectible tier-card accents.
- Moderation queue uses the same panel system as admin, but content-status controls stay separate from member tier and role controls.
- Mobile uses the same source with responsive CSS breakpoints.
- Reduced-motion device settings tone down most animations.

## Update Rule

When theme colours, logo behaviour, locked-state styling, typography, or core motion changes, update this file in the same change so the brand rules stay current.

## Brand Asset Files

The organized brand assets live under `assets/brand/`.

- Logo mark, black: `assets/brand/logo/kritix-logo-black.png`.
- Logo mark, white: `assets/brand/logo/kritix-logo-white.png`.
- Name mark, black: `assets/brand/name/kritix-name-black.png`.
- Name mark, white: `assets/brand/name/kritix-name-white.png`.
- Logo and name lockup, black: `assets/brand/lockup/kritix-logo-name-black.png`.
- Logo and name lockup, white: `assets/brand/lockup/kritix-logo-name-white.png`.
- Bookmark/favicon image: `assets/favicon.png`, currently using the black logo and name lockup.

The older root files remain in `assets/` for compatibility and are kept as the white default versions:

- `assets/kritix-logo-mark.png`.
- `assets/kritix-name-mark.png`.
- `assets/kritix-logo-name.png`.
