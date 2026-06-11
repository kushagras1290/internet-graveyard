---
name: The Internet Graveyard
colors:
  surface: '#111417'
  surface-dim: '#111417'
  surface-bright: '#37393d'
  surface-container-lowest: '#0c0e12'
  surface-container-low: '#191c1f'
  surface-container: '#1d2023'
  surface-container-high: '#282a2e'
  surface-container-highest: '#323539'
  on-surface: '#e1e2e7'
  on-surface-variant: '#bccabb'
  inverse-surface: '#e1e2e7'
  inverse-on-surface: '#2e3134'
  outline: '#869486'
  outline-variant: '#3d4a3e'
  surface-tint: '#4de082'
  primary: '#6bfb9a'
  on-primary: '#003919'
  primary-container: '#4ade80'
  on-primary-container: '#005e2d'
  inverse-primary: '#006d36'
  secondary: '#ddb7ff'
  on-secondary: '#490080'
  secondary-container: '#6f00be'
  on-secondary-container: '#d6a9ff'
  tertiary: '#ffd7d3'
  on-tertiary: '#68000a'
  tertiary-container: '#ffb0aa'
  on-tertiary-container: '#a50318'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6dfe9c'
  primary-fixed-dim: '#4de082'
  on-primary-fixed: '#00210c'
  on-primary-fixed-variant: '#005227'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3ad'
  on-tertiary-fixed: '#410004'
  on-tertiary-fixed-variant: '#930013'
  background: '#111417'
  on-background: '#e1e2e7'
  surface-variant: '#323539'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 80px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 160px
---

## Brand & Style

This design system establishes a **Retro-futuristic Cinematic** aesthetic, blending the nostalgia of early web exploration with a high-fidelity, eerie digital afterlife. The brand personality is haunting yet premium—a curated museum of digital ghosts.

The design style utilizes **Dark Glassmorphism** and **Digital Brutalism**. Interfaces should feel like advanced archaeological tools: precise, technical, and slightly cold. Key visual identifiers include pixel-noise overlays, subtle scanning lines, and "broken" UI fragments that suggest a decaying digital infrastructure held together by modern engineering.

**Emotional Response:**
- **Discovery:** The thrill of unearthing forgotten data.
- **Solitude:** A vast, immersive space that feels quiet and expansive.
- **Legacy:** A sense of permanence and respect for what once was.

## Colors

The palette is rooted in deep obsidian tones to create an infinite sense of depth.

- **Background (#05070A):** A near-black navy that serves as the void. Use this for the base canvas and deep container backgrounds.
- **Ghost Green (#4ADE80):** The primary data color. Used for active states, terminal cursors, and "living" data.
- **Dead Neon Purple (#A855F7):** The secondary accent. Used for historical markers, premium content, and decorative gradients.
- **Corrupted Red (#EF4444):** Used sparingly for critical errors, "lost" files, or visual glitches.
- **Glass Surfaces:** Use `rgba(5, 7, 10, 0.6)` with a 20px backdrop blur for all floating containers.

## Typography

The typographic hierarchy prioritizes technical precision and cinematic impact.

- **Headlines:** Use **Space Grotesk**. For large display sizes, apply a slight "glitch" offset in CSS (shifting the red/green channels by 1-2px) during hover states.
- **Body:** Use **Geist** for its neutral, engineered feel. Maintain high line-height to ensure readability against dark, textured backgrounds.
- **Metadata:** Use **IBM Plex Mono** for all technical data, timestamps, and "file coordinates." This reinforces the terminal/database narrative.

## Layout & Spacing

This design system uses a **Fluid Immersive Grid** designed for scroll-driven storytelling.

- **High Whitespace:** Sections are separated by large vertical gaps (`160px+`) to allow content to breathe and feel like isolated artifacts in a void.
- **Grid Model:** Use a 12-column grid for desktop with wide gutters. Elements should frequently break the grid—offsetting images or text blocks by 1-2 columns to create a "fragmented" look.
- **Mobile Adaptivity:** On mobile, margins compress to `20px`. Complex multi-column layouts must collapse into a single vertical stream of "archival cards."
- **Safe Areas:** Ensure interactive elements are padded by at least `12px` to prevent overlap with background decorative "glitch" elements.

## Elevation & Depth

Hierarchy is achieved through **Luminance and Blur** rather than traditional shadows.

1.  **Level 0 (The Void):** Background color #05070A with a global noise texture overlay (opacity 0.03).
2.  **Level 1 (The Glass):** Semi-transparent surfaces with a `1px` stroke using Ghost Green at 10% opacity. Backdrop-filter blur set to `24px`.
3.  **Level 2 (The Active Component):** Elements like buttons or active cards feature a soft outer glow (`box-shadow: 0 0 15px rgba(74, 222, 128, 0.2)`).
4.  **Floating Elements:** Tooltips and floating labels use no background—only a sharp 1px Ghost Green border and IBM Plex Mono text.

## Shapes

The shape language is **Brutalist and Sharp**. 

- **Corners:** Use 0px border-radius for all primary UI elements (buttons, inputs, cards). This reinforces the "legacy software" and "terminal" aesthetic.
- **Decorative Clips:** For large cards or hero sections, use `clip-path` to "cut" the corners at 45-degree angles (dog-eared look) to mimic digital blueprints.
- **Separators:** Use thin 1px horizontal lines that fade out at the edges using a linear gradient (transparent -> stroke-color -> transparent).

## Components

### Buttons
- **Primary:** Solid Ghost Green text, no background, 1px Ghost Green border. On hover, background fills with Ghost Green and text turns to Background Navy.
- **Ghost:** Grey-blue text with a subtle scan-line pattern background.

### Input Fields
- **Terminal Style:** No bottom or side borders, only a 1px top border. Prefixed with a `>` character in Ghost Green.
- **Focus State:** The `>` character should blink like a terminal cursor.

### Cards (The "Relic" Card)
- Semi-transparent black background.
- Top-right corner displays a unique "Hex ID" in IBM Plex Mono.
- Subtle 1px border. On hover, the border color shifts from Grey-blue to Ghost Green.

### Chips / Status Indicators
- Small, rectangular blocks. 
- "Active" status: Ghost Green text with a 2px blinking dot.
- "Dead" status: Corrupted Red text with a "strikethrough" decorative line.

### Scanners (System Specific)
- A horizontal line that continuously moves vertically across the viewport or specific images at a low opacity (0.05) to simulate a radar or data scanner.