---
name: Nordic Slate Light
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#42484a'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#72787b'
  outline-variant: '#c2c7ca'
  surface-tint: '#49626c'
  primary: '#3f5861'
  on-primary: '#ffffff'
  primary-container: '#57707a'
  on-primary-container: '#d8f3ff'
  inverse-primary: '#b0cbd6'
  secondary: '#4c616c'
  on-secondary: '#ffffff'
  secondary-container: '#cce3ef'
  on-secondary-container: '#506670'
  tertiary: '#6b4e38'
  on-tertiary: '#ffffff'
  tertiary-container: '#85664e'
  on-tertiary-container: '#ffebdf'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cce7f2'
  primary-fixed-dim: '#b0cbd6'
  on-primary-fixed: '#031f27'
  on-primary-fixed-variant: '#324a54'
  secondary-fixed: '#cfe6f2'
  secondary-fixed-dim: '#b3cad6'
  on-secondary-fixed: '#071e27'
  on-secondary-fixed-variant: '#354a53'
  tertiary-fixed: '#ffdcc3'
  tertiary-fixed-dim: '#e6bfa3'
  on-tertiary-fixed: '#2b1705'
  on-tertiary-fixed-variant: '#5c412b'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
  deep-charcoal: '#191D23'
  soft-mist: '#DEDCDC'
  crisp-white: '#FFFFFF'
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

This design system establishes a crisp, airy, and precision-driven digital experience. Engineered for focused, high-density workflows—such as analytical platforms, productivity suites, and architecture or engineering software—it translates calm authority into an open, daylight-first environment.

Drawing inspiration from technical minimalism and low-contrast tonal layering:
- **Atmosphere:** Bright, architectural, and composed. Clean off-white and soft mist surfaces open up the viewport, while muted steel-slate accents provide grounded structural clarity.
- **Personality:** Restrained, mature, analytical, and distinctly sophisticated. It avoids harsh, sterile glare by balancing pure white cards against cool neutral canvases and deep charcoal typography.
- **Visual Rhythm:** Structured and weightless, utilizing quiet tonal transitions, hairline borders, and gentle surface elevation rather than heavy drop shadows.

## Colors

The palette is adapted for a crisp, high-legibility light mode architecture while preserving the cool, architectural character of the original accents:

- **Primary Canvas / Off-White (`#F5F6F7`):** Serves as the global backdrop and foundational canvas, reducing eye strain compared to pure white.
- **Elevated Surface / Crisp White (`#FFFFFF`):** Applied to primary cards, active panels, and modal containers to create clean separation against the `#F5F6F7` canvas.
- **Secondary Surface / Soft Mist Grey (`#DEDCDC`):** Used for recessed containers, subtle dividers, inactive tab tracks, and secondary surface tiers.
- **Primary Accent / Muted Steel Blue (`#57707A`):** The core interactive and structural accent. Applied to primary buttons, active states, focus rings, and key data highlights.
- **Secondary Accent / Cool Slate Grey (`#7B919C`):** Used for subtle component borders, icon strokes, secondary badges, and tertiary actions.
- **Primary Text / Deep Charcoal (`#191D23`):** The primary foreground text color, ensuring sharp, high-contrast readability across all light surfaces.

## Typography

The type system pairs **Space Grotesk** for display and headline scales with **Manrope** for body and interface labels:
- **Headlines (Space Grotesk):** Provides a clean, modern, slightly engineered touch with geometric proportions that align with architectural precision.
- **Interface & Text (Manrope):** Delivers open geometric counters and exceptional legibility across dense screens, tables, and nested panels.
- Headings default to deep charcoal (`#191D23`), while subtitles and metadata systematically step down to `#57707A` and `#7B919C` to preserve clear visual hierarchy on light surfaces.

## Layout & Spacing

A structured fluid layout system based on an 8px/4px base grid ensures predictable distribution and proportional padding across viewports:

- **Desktop (>= 1024px):** 12-column layout with `2rem` outer margins and `1.5rem` gutters. Sidebars maintain fixed functional widths (240px–300px) while content panels adapt dynamically.
- **Tablet (768px – 1023px):** 8-column layout with `1.5rem` outer margins and `1rem` gutters. Tool panels collapse into side-sheets or tab bars.
- **Mobile (< 768px):** 4-column layout with `1rem` outer margins and `1rem` gutters. Stacked single-column hierarchy for nested blocks.

## Elevation & Depth

Visual depth is achieved primarily through **tonal surface stepping** and **refined hairline borders** rather than heavy drop shadows:

- **Level 0 (Canvas Base):** Off-white `#F5F6F7`.
- **Level 1 (Panels & Cards):** Crisp white `#FFFFFF` surfaces framed by a delicate 1px border of `#DEDCDC` or `#7B919C` at 20% opacity.
- **Level 2 (Popovers, Modals & Floating Elements):** Crisp white `#FFFFFF` surface with an ultra-soft ambient shadow (`rgba(25, 29, 35, 0.08)` with 20px blur and 6px vertical offset), bound by a 1px `#DEDCDC` edge.
- **Level 3 (Recessed & Inset Areas):** Soft mist `#DEDCDC` at 40–60% opacity over `#F5F6F7` to visually sink input wells, code blocks, and inactive tracks.

## Shapes

The design system implements a rounded aesthetic (Level 2: `0.5rem` / 8px default radii). This provides a modern, ergonomic feel that softens technical density:
- **Base Components (Inputs, Buttons, Chips):** `0.5rem` (8px).
- **Cards, Panels, & Dialogs (`rounded-lg`):** `1rem` (16px).
- **Hero Containers & Modular Feature Panels (`rounded-xl`):** `1.5rem` (24px).
- **Pills / Status Dots:** Fully circular (`9999px`) for persistent metadata or active session tags.

## Components

### Buttons
- **Primary:** Surface fill in `#57707A` with text in `#FFFFFF` (`label-lg`). Hover shifts background to `#191D23`.
- **Secondary:** Surface fill in `#FFFFFF` with a 1px border in `#7B919C` and `#191D23` text. Hover transitions background to `#F5F6F7`.
- **Ghost / Tertiary:** No background, `#57707A` text, shifting to `#191D23` text with `#DEDCDC` (40% opacity) background on hover.

### Chips & Badges
- **Status Badges:** Subtle filled backgrounds using `#7B919C` at 15% opacity, bordered by `#7B919C` at 30% opacity, typography set to `label-md` in `#57707A`.
- **Filter Chips:** 8px radius with a 1px stroke of `#DEDCDC` on `#FFFFFF`. Selected state switches to a solid `#57707A` fill with `#FFFFFF` label.

### Lists
- **List Items:** Crisp `#FFFFFF` or transparent rows with `0.75rem` vertical padding, separated by 1px `#DEDCDC` dividers. Hover state applies `#F5F6F7` background.

### Form Inputs & Selects
- **Input Fields:** Filled with `#FFFFFF`, 1px border in `#7B919C` at 40% opacity, text in `#191D23`, and placeholder in `#7B919C`.
- **Focus State:** 1.5px border in `#57707A` accompanied by an ambient `#57707A` outer focus ring (3px spread at 15% opacity).

### Checkboxes & Radios
- **Unchecked:** `#FFFFFF` box with a 1.5px outline in `#7B919C`.
- **Checked:** Solid `#57707A` fill with `#FFFFFF` glyph icon for clear contrast.

### Cards & Content Containers
- Structured with `#FFFFFF` background bounded by a 1px border of `#DEDCDC`.
- Card headers utilize `headline-sm` in `#191D23` with secondary descriptors in `#57707A`.

### Tables & Data Grids
- **Header:** Background `#F5F6F7`, bottom border 1px solid `#DEDCDC`, column labels in `label-sm` using `#57707A`.
- **Rows:** Crisp `#FFFFFF` rows with alternating `#F5F6F7` at 50% opacity; hover row state shifts to `#DEDCDC` at 30% opacity with text in `#191D23`.