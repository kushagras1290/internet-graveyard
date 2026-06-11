---
name: Aura Radiant
colors:
  surface: '#fff8f4'
  surface-dim: '#e7d7c8'
  surface-bright: '#fff8f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1e5'
  surface-container: '#fbebdb'
  surface-container-high: '#f5e6d6'
  surface-container-highest: '#f0e0d0'
  on-surface: '#221a11'
  on-surface-variant: '#534433'
  inverse-surface: '#382f24'
  inverse-on-surface: '#feeede'
  outline: '#857460'
  outline-variant: '#d8c3ac'
  surface-tint: '#845400'
  primary: '#845400'
  on-primary: '#ffffff'
  primary-container: '#ffa808'
  on-primary-container: '#694200'
  inverse-primary: '#ffb958'
  secondary: '#7d5722'
  on-secondary: '#ffffff'
  secondary-container: '#ffcb8b'
  on-secondary-container: '#795420'
  tertiary: '#006684'
  on-tertiary: '#ffffff'
  tertiary-container: '#0bc9ff'
  on-tertiary-container: '#005168'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffddb5'
  primary-fixed-dim: '#ffb958'
  on-primary-fixed: '#2a1800'
  on-primary-fixed-variant: '#643f00'
  secondary-fixed: '#ffddb6'
  secondary-fixed-dim: '#f0be7f'
  on-secondary-fixed: '#2a1800'
  on-secondary-fixed-variant: '#62400c'
  tertiary-fixed: '#bde9ff'
  tertiary-fixed-dim: '#66d3ff'
  on-tertiary-fixed: '#001f2a'
  on-tertiary-fixed-variant: '#004d64'
  background: '#fff8f4'
  on-background: '#221a11'
  surface-variant: '#f0e0d0'
typography:
  headline-lg:
    fontFamily: Arimo
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Arimo
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Domine
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Domine
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Bodoni Moda
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
---

# Aura Radiant Design System

## Brand & Style
Aura Radiant is a design system focused on warmth, clarity, and approachability. The brand personality is energetic yet grounded, evoking a sense of optimism and reliability. The visual style leans into a **Corporate Modern** aesthetic with a touch of warmth, utilizing high-quality typography and a vibrant color palette to create a professional but inviting user experience. It avoids clinical coldness by utilizing organic tones and soft geometric shapes.

## Colors
The palette is centered around a vibrant, sun-drenched seed color. 
- **Primary:** #fda600 (Vibrant Amber) - used for primary actions and branding.
- **Secondary:** #986f38 (Bronze) - used for supporting elements and depth.
- **Tertiary:** #07c9ff (Sky Blue) - used for accents, links, and highlights.
- **Neutral:** #817568 (Warm Taupe) - used for text, borders, and surfaces.

## Typography
The typographic system uses a sophisticated mix of three typefaces to establish hierarchy:
- **Headlines (Arimo):** Bold, modern, and highly legible sans-serif for structural clarity.
- **Body (Domine):** A classic serif for long-form reading and approachable communication.
- **Labels (Bodoni Moda):** An elegant, high-contrast serif used for small captions and UI labels to add character.

## Layout & Spacing
The system utilizes a fluid grid with a baseline unit of 8px. Layouts are designed to be flexible, with standard gutters of 16px to ensure breathable spacing between elements. On mobile, margins are reduced to 16px, while desktop layouts expand to utilize a 12-column grid.

## Elevation & Depth
Visual hierarchy is established through **Tonal Layers** and soft ambient shadows. Surfaces use subtle shifts in the neutral color palette to indicate stacking, while interactive elements like cards and buttons utilize diffused shadows with a slight warm taupe tint to feel lifted from the page.

## Shapes
The design language is friendly and approachable, utilizing a **Pill-shaped** strategy. Standard UI elements feature 1rem (16px) roundedness, while larger containers like cards and dialogs use 2rem (32px) or 3rem (48px) to maintain a soft, organic appearance across the interface.

## Components
- **Buttons:** Fully rounded (pill-shaped) with the primary amber fill. Text labels use Bodoni Moda for a refined look.
- **Cards:** Large corner radii with soft ambient shadows and warm neutral backgrounds.
- **Inputs:** Rounded containers with subtle 1px borders in the neutral-warm tone, shifting to primary amber on focus.
- **Chips:** Small, pill-shaped badges using tertiary sky-blue backgrounds for high-visibility status indicators.