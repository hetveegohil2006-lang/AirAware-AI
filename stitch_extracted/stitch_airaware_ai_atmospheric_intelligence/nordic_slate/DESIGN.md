---
name: Nordic Slate
colors:
  surface: '#131314'
  surface-dim: '#131314'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0f'
  surface-container-low: '#1b1c1c'
  surface-container: '#1f2020'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#343535'
  on-surface: '#e4e2e2'
  on-surface-variant: '#c6c6cb'
  inverse-surface: '#e4e2e2'
  inverse-on-surface: '#303031'
  outline: '#8f9095'
  outline-variant: '#45474b'
  surface-tint: '#c3c6cf'
  primary: '#c3c6cf'
  on-primary: '#2d3137'
  primary-container: '#191d23'
  on-primary-container: '#81858c'
  inverse-primary: '#5b5e66'
  secondary: '#b0cbd6'
  on-secondary: '#1b343d'
  secondary-container: '#344d56'
  on-secondary-container: '#a2bdc8'
  tertiary: '#b3cad6'
  on-tertiary: '#1e333c'
  tertiary-container: '#081f28'
  on-tertiary-container: '#728893'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dfe2eb'
  primary-fixed-dim: '#c3c6cf'
  on-primary-fixed: '#181c22'
  on-primary-fixed-variant: '#43474e'
  secondary-fixed: '#cce7f2'
  secondary-fixed-dim: '#b0cbd6'
  on-secondary-fixed: '#031f27'
  on-secondary-fixed-variant: '#324a54'
  tertiary-fixed: '#cfe6f2'
  tertiary-fixed-dim: '#b3cad6'
  on-tertiary-fixed: '#071e27'
  on-tertiary-fixed-variant: '#354a53'
  background: '#131314'
  on-background: '#e4e2e2'
  surface-variant: '#343535'
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 3.5rem
    fontWeight: '600'
    lineHeight: 4rem
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Space Grotesk
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: 2.75rem
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 2.25rem
    fontWeight: '500'
    lineHeight: 2.75rem
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 1.75rem
    fontWeight: '500'
    lineHeight: 2.25rem
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: 2rem
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 1.25rem
    fontWeight: '500'
    lineHeight: 1.75rem
  body-lg:
    fontFamily: Manrope
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: 1.75rem
  body-md:
    fontFamily: Manrope
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.5rem
  body-sm:
    fontFamily: Manrope
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.25rem
  label-lg:
    fontFamily: Manrope
    fontSize: 0.875rem
    fontWeight: '600'
    lineHeight: 1.25rem
    letterSpacing: 0.01em
  label-md:
    fontFamily: Manrope
    fontSize: 0.75rem
    fontWeight: '600'
    lineHeight: 1rem
    letterSpacing: 0.03em
  label-sm:
    fontFamily: Manrope
    fontSize: 0.6875rem
    fontWeight: '500'
    lineHeight: 0.875rem
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes an atmospheric, contemplative, and precision-driven digital experience. Engineered for focused, high-density workflows—such as analytical platforms, high-end productivity suites, and architecture or engineering software—it emphasizes calm authority over aggressive high-contrast saturation.

Drawing inspiration from technical minimalism and low-contrast tonal layering:
- **Atmosphere:** Deep, muted, and architectural. The deep slate tone anchors the viewport, while soft lilac and mist accents yield an organic, tactile precision.
- **Personality:** Restrained, mature, analytical, and distinctly sophisticated. It avoids eye-straining pure blacks (#000000) and glaring pure whites (#FFFFFF), relying on finely graduated cool slates.
- **Visual Rhythm:** Structured and grounded, utilizing quiet tonal transitions, refined borders, and gentle surface elevation rather than harsh drop shadows.

## Colors

The palette is derived directly from the provided reference specification, organized for a dark-first UI architecture:

- **Primary Canvas / Dark Charcoal (`#191D23`):** Serves as the global backdrop, core navigation framing, and deep foundational surface.
- **Accent / Muted Steel Blue (`#57707A`):** The functional dark surface tier and primary structural accent. Applied to elevated cards, active button states, and active container fills.
- **Secondary / Cool Slate Grey (`#7B919C`):** Used for subtle component borders, inactive tabs, icon strokes, and tertiary actions.
- **Surface / Light Slate (`#989DAA`):** Serves as secondary copy, muted metadata, and high-visibility borders against deep surfaces.
- **Muted / Soft Lilac Grey (`#C5BAC4`):** An expressive desaturated lilac providing subtle, warm contrast for secondary highlights, badge backgrounds, and chip accents.
- **Background / Soft Mist Grey (`#DEDCDC`):** The primary foreground text color in dark mode, ensuring optimal contrast and readability against `#191D23` and `#57707A` surfaces without visual harshness.

## Typography

The type system pairs **Space Grotesk** for display and headline scales with **Manrope** for body and interface labels:
- **Headlines (Space Grotesk):** Provides a clean, modern, slightly engineered touch with geometric proportions and subtle idiosyncratic quirks that align with architectural precision.
- **Interface & Text (Manrope):** Delivers open geometric counters and exceptional legibility across dense screens, tables, and nested panels.
- Headings default to primary text (`#DEDCDC`), while subtitles and meta text systematically step down to `#C5BAC4` and `#989DAA` to preserve visual hierarchy.

## Layout & Spacing

A structured fluid layout system based on an 8px/4px base grid ensures predictable distribution and proportional padding across viewports:

- **Desktop (>= 1024px):** 12-column layout with `2rem` outer margins and `1.5rem` gutters. Sidebars maintain fixed functional widths (240px–300px) while content panels adapt dynamically.
- **Tablet (768px – 1023px):** 8-column layout with `1.5rem` outer margins and `1rem` gutters. Tool panels collapse into side-sheets or tab bars.
- **Mobile (< 768px):** 4-column layout with `1rem` outer margins and `0.75rem` to `1rem` gutters. Stacked single-column hierarchy for nested blocks.

## Elevation & Depth

Visual depth is achieved primarily through **tonal transitions** and **refined micro-borders** rather than heavy blurred drop shadows:

- **Level 0 (Canvas Base):** Deep slate `#191D23`.
- **Level 1 (Panels & Cards):** Steel blue tint `#57707A` blended at 15–25% opacity over `#191D23`, framed by a delicate 1px border of `#7B919C` at 30% opacity.
- **Level 2 (Popovers, Modals & Floating Elements):** Solid `#57707A` surface with an ultra-soft ambient shadow (`rgba(25, 29, 35, 0.55)` with 24px blur and 4px offset), bound by a 1px `#989DAA` edge rim.
- **Level 3 (Overlay Highlights):** Subtle inner glows created with 1px top-highlight borders using `#DEDCDC` at 15% opacity to simulate ambient overhead lighting on technical slate materials.

## Shapes

The design system implements a rounded aesthetic (Level 2: `0.5rem` / 8px default radii). This provides a modern, ergonomic feel that softens technical density:
- **Base Components (Inputs, Buttons, Chips):** `0.5rem` (8px).
- **Cards, Panels, & Dialogs (`rounded-lg`):** `1rem` (16px).
- **Hero Containers & Modular Feature Panels (`rounded-xl`):** `1.5rem` (24px).
- **Pills / Status Dots:** Fully circular (9999px) for persistent metadata or active session tags.

## Components

### Buttons
- **Primary:** Surface fill in `#DEDCDC` with text in `#191D23` (`label-lg`). Hover shifts background to `#C5BAC4`.
- **Secondary:** Surface fill in `#57707A` at 40% opacity with a 1px border in `#7B919C` and `#DEDCDC` text. Hover transitions background to `#57707A` at 70% opacity.
- **Ghost / Tertiary:** No background, `#989DAA` text, shifting to `#DEDCDC` text with `#57707A` (15% opacity) on hover.

### Chips & Badges
- **Status Badges:** Subtle filled backgrounds using `#57707A` at 30% opacity, bordered by `#7B919C` at 40% opacity, typography set to `label-md` in `#C5BAC4`.
- **Filter Chips:** 8px radius with a 1px stroke of `#7B919C`. Selected state switches to a solid `#57707A` fill with `#DEDCDC` label.

### Form Inputs & Selects
- **Input Fields:** Filled with `#191D23` inset, 1px border in `#7B919C` at 50% opacity, text in `#DEDCDC`, and placeholder in `#989DAA`.
- **Focus State:** 1.5px border in `#DEDCDC` accompanied by an ambient `#57707A` outer focus ring (3px spread at 30% opacity).

### Checkboxes & Radios
- **Unchecked:** Inactive `#191D23` box with a 1.5px outline in `#7B919C`.
- **Checked:** Solid `#DEDCDC` fill with `#191D23` glyph icon for maximum clarity.

### Cards & Content Containers
- Structured with `#191D23` background elevated by an internal tint of `#57707A` at 20%, bounded by a 1px border of `#7B919C` (35% opacity).
- Card headers utilize `headline-sm` in `#DEDCDC` with secondary descriptors in `#989DAA`.

### Tables & Data Grids
- **Header:** Background `#191D23`, bottom border 1px solid `#7B919C` (40% opacity), column labels in `label-sm` using `#C5BAC4`.
- **Rows:** Alternating rows with `#57707A` at 8% opacity; hover row state lifts to `#57707A` at 25% opacity with text in `#DEDCDC`.