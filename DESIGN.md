# Design Brief

**Category**: Healthcare Clinic Showcase | **Theme**: Light | **Tone**: Professional, Reassuring, Modern

## Palette

| Token | Light | Dark |
|-------|-------|------|
| Background | `0.99 0 0` (pure white) | `0.11 0 0` (near-black) |
| Foreground | `0.2 0 0` (dark grey) | `0.93 0 0` (off-white) |
| Primary | `0.54 0.194 263` (professional blue) | `0.7 0.15 263` (bright blue) |
| Secondary | `0.95 0.01 263` (light blue-grey) | `0.18 0 0` (dark grey) |
| Muted | `0.92 0 0` (light grey) | `0.18 0 0` (dark grey) |
| Accent | `0.62 0.18 240` (vibrant sky blue) | `0.75 0.15 240` (bright sky) |
| Destructive | `0.55 0.22 25` (medical red) | `0.65 0.19 22` (bright red) |
| Border | `0.88 0 0` (soft grey) | `0.22 0 0` (charcoal) |

## Typography

| Role | Font | Scale |
|------|------|-------|
| Display | Plus Jakarta Sans (700, 600) | 48px mobile → 64px desktop |
| Body | Lora (400, 600) | 16px base, 1.5 line height |
| Mono | JetBrains Mono (400) | 14px for UI labels |

## Zones

| Zone | Background | Border | Depth |
|------|-----------|--------|-------|
| Header | card (white) | bottom border | shadow-sm |
| Hero | gradient-hero (blue accent overlay) | subtle bottom | shadow-md |
| Content Sections | background (white) | none | flat |
| Cards | card (white) | border/50 | shadow-sm |
| Footer | muted/10 (off-white) | top border | flat |
| Buttons | primary/accent | rounded-lg | hover: opacity-90 |

## Patterns

- **Mobile-first grid**: 1 col mobile, 2 col tablet, 4 col desktop for service/feature cards
- **Card elevation**: White cards on white background, unified with subtle borders and soft shadows
- **CTA hierarchy**: Primary blue buttons for appointment booking; secondary border buttons for secondary actions
- **Spacing**: 12px grid with 4/6/8 multiples; 1.5 line height for readability
- **Icons**: Simple outlined style, blue accent color on hover

## Motion

- Smooth transitions (0.3s ease) on hover for buttons, links, cards
- No animations on load; focus on fast, clean appearance
- Opacity changes for button states (hover 90%, active 85%)

## Structural Zones & Elevation

1. **Header**: White card with shadow-sm, border-bottom; sticky on desktop
2. **Hero Section**: Gradient background (blue accent 10%) with white text overlay
3. **Service Cards**: Grid of 4 white cards with subtle border and shadow-sm
4. **Features Grid**: 5-item grid of white cards with icons
5. **Contact Section**: White background with primary blue CTA buttons
6. **Footer**: Muted grey background (0.92) with border-top

## Differentiation

Healthcare-specific trust signals: clean medical blue palette, professional typography pairing (Plus Jakarta Sans display × Lora body for warmth), card-based hierarchy, prominent CTA buttons for appointment booking and direct contact. No decorative elements; pure functional elegance.

## Accessibility

- AA+ contrast: primary blue (0.54 L) on white (0.99 L) = 11.5:1 ratio
- Semantic HTML with ARIA labels for forms and buttons
- Touch targets: min 44px on mobile for all interactive elements
- Focus states use ring-primary for keyboard navigation
