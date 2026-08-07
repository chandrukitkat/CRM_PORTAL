---
name: Lumina Dynamics
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#d0c2d5'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#998d9e'
  outline-variant: '#4d4353'
  surface-tint: '#e0b6ff'
  primary: '#e0b6ff'
  on-primary: '#4c007d'
  primary-container: '#9d4edd'
  on-primary-container: '#fffdff'
  inverse-primary: '#8433c4'
  secondary: '#e6feff'
  on-secondary: '#003739'
  secondary-container: '#00f4fe'
  on-secondary-container: '#006c71'
  tertiary: '#ffb1c3'
  on-tertiary: '#66002c'
  tertiary-container: '#e5006d'
  on-tertiary-container: '#fffdff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#f2daff'
  primary-fixed-dim: '#e0b6ff'
  on-primary-fixed: '#2e004e'
  on-primary-fixed-variant: '#6a0baa'
  secondary-fixed: '#63f7ff'
  secondary-fixed-dim: '#00dce5'
  on-secondary-fixed: '#002021'
  on-secondary-fixed-variant: '#004f53'
  tertiary-fixed: '#ffd9e0'
  tertiary-fixed-dim: '#ffb1c3'
  on-tertiary-fixed: '#3f0019'
  on-tertiary-fixed-variant: '#8f0041'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.1em
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-margin: 32px
  gutter: 24px
  card-padding: 20px
  stack-gap: 12px
---

## Brand & Style

The design system is engineered for a high-performance Lead Management CRM that balances professional utility with futuristic aesthetics. The personality is visionary, precise, and premium. It targets sales leaders and high-growth teams who value a workspace that feels like a cutting-edge command center rather than a static database.

The visual style is **3D Glassmorphism**. This approach utilizes multi-layered translucency, "frosted glass" textures, and deep spatial hierarchy. The UI should evoke a sense of digital depth through the use of soft background blurs, chromatic aberration on edge highlights, and high-fidelity 3D assets that appear to float within the interface. It moves beyond flat SaaS conventions to create a tactile, immersive environment that makes data management feel more engaging and less like a chore.

## Colors

This design system utilizes a "Deep Space" dark mode as its foundation to maximize the glow and translucency effects of glassmorphism.

- **Primary (Electric Purple):** Used for main actions, active states, and primary lead indicators. It provides a sense of luxury and technological sophistication.
- **Secondary (Cyan):** Used for success states, secondary CTA highlights, and data visualizations. It provides a high-contrast "neon" energy against the dark background.
- **Tertiary (Vivid Pink):** Used sparingly for urgent alerts, high-value lead markers, or "hot" status indicators.
- **Neutral (Midnight):** A range of deep navy and charcoal tones that form the background layers. Avoid pure black (#000) to maintain a sense of soft depth.

Surface colors should never be solid; they are composed of semi-transparent fills (e.g., `rgba(255, 255, 255, 0.05)`) paired with backdrop blurs.

## Typography

The typography strategy prioritizes absolute clarity against complex backgrounds. **Inter** is the primary typeface for its exceptional legibility and neutral, professional tone. 

- **Display & Headlines:** Use tighter letter-spacing and heavy weights to create a strong visual anchor for lead names and revenue totals.
- **Labels:** **JetBrains Mono** is introduced for metadata, status tags, and technical values to lean into the futuristic, "coded" aesthetic. 
- **Readability:** On glass surfaces, ensure a high contrast ratio. Use white text with 90% opacity for primary content and 60% for secondary descriptions. Avoid thin font weights on translucent backgrounds to prevent "bleeding" into the blur.

## Layout & Spacing

The layout utilizes a **fluid grid system** designed for expansive data density. It follows an 8px base grid to ensure mathematical harmony between elements.

- **Desktop (1440px+):** 12-column grid with 32px side margins. Panels should appear to float over a fixed background pattern or 3D gradient.
- **Tablet (768px - 1439px):** Transitions to an 8-column grid. The sidebar collapses into a thin iconic rail to maximize work area.
- **Mobile (< 767px):** 4-column grid. Glass effects are reduced in complexity (lower blur radius) to maintain performance on mobile GPUs.

Spacing should feel "airy." Use generous internal padding within glass containers to prevent content from feeling crowded against the glowing borders.

## Elevation & Depth

This design system replaces traditional shadows with **Tonal Glass Layering** and **Inner Glows**.

- **Z-Axis Hierarchy:**
    - **L1 (Background):** Deep gradient with soft, out-of-focus 3D geometric shapes.
    - **L2 (Main Containers):** 10% white opacity, 20px backdrop-blur. 1px solid border at 15% white opacity.
    - **L3 (Active Cards/Modals):** 18% white opacity, 40px backdrop-blur. Features a subtle "rim light" (1px top and left border in Secondary Cyan at 30% opacity).
    - **L4 (Floating Actions):** Use a high-spread ambient shadow tinted with the Primary Purple to create a "glow" effect rather than a dark shadow.

- **Depth Interaction:** When a user hovers over a lead card, it should scale slightly (1.02x) and the backdrop blur should increase, simulating physical movement toward the user.

## Shapes

The shape language is sophisticated and modern. 
- **Containers:** Use `rounded-lg` (16px) for main dashboard cards and modules.
- **Interactive Elements:** Buttons and input fields use `rounded-md` (8px) to maintain a crisp, professional feel.
- **Status Pills:** Use fully rounded (pill-shaped) geometry to distinguish them clearly from the structural rectangles of the grid.

All glass containers must feature a 1px "micro-border." This border should be a linear gradient (top-left to bottom-right) from 20% white to 5% white, creating a realistic glass edge that catches light.

## Components

- **Buttons:** Primary buttons use a vibrant gradient from Primary Purple to a deeper shade, with a subtle inner glow. Secondary buttons are "Ghost Glass"—transparent with a 1px border that illuminates on hover.
- **Lead Cards:** Feature a "Glass-Slab" look. Lead status is indicated by a vertical 4px glowing stripe on the left edge (using the Cyan or Purple accent). 
- **Input Fields:** Dark, recessed backgrounds (5% white) with a 1px border. On focus, the border glows with the Secondary Cyan and a soft outer bloom.
- **Chips/Badges:** High-saturation background at 20% opacity with 100% opacity text in the same color (e.g., Cyan text on a dark-cyan glass badge).
- **Charts:** Use "Neon Glow" lines. Instead of flat fills, area charts should use vertical gradients that fade into transparency at the baseline.
- **3D Elements:** Incorporate high-quality 3D icons (e.g., a glass-textured funnel for "Pipeline") to represent abstract CRM concepts, adding to the premium SaaS feel.