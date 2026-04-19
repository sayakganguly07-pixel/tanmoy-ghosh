# Design Brief

## Direction

Civic professional profile — modern, trustworthy interface for community engagement and constituent services.

## Tone

Editorial + civic. Clean, spacious typography with professional blue trust signals and warm action accents—grounded, not bureaucratic.

## Differentiation

Deep blue primary navigation + warm amber CTAs (Participate, Register) creates visual separation between navigation authority and constituent action.

## Color Palette

| Token      | OKLCH            | Role                                  |
|:-----------|:-----------------|:--------------------------------------|
| background | 0.98 0.002 260   | Light neutral surfaces, primary bg    |
| foreground | 0.2 0.015 260    | Deep neutral text, high contrast      |
| primary    | 0.45 0.18 250    | Professional blue, nav, headers, CTAs |
| accent     | 0.68 0.18 70     | Warm amber, action buttons            |
| card       | 0.99 0.001 260   | Off-white card surfaces               |
| muted      | 0.92 0.008 260   | Secondary text, borders               |

## Typography

- Display: Space Grotesk — modern geometric, section headers, hero
- Body: General Sans — clean, readable, high contrast at all sizes
- Mono: JetBrains Mono — data tables, form validation feedback
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold`, label `text-xs font-semibold uppercase tracking-widest`, body `text-base md:text-lg`

## Elevation & Depth

Subtle shadows (0.5–1px blur), thin borders, spacious cards. Light grey dividers between sections; card surfaces elevated 2–4px above background via subtle shadow and 1px border.

## Structural Zones

| Zone    | Background      | Border        | Notes                                         |
|:--------|:----------------|:--------------|:----------------------------------------------|
| Header  | blue primary    | none          | Profile hero with image, bio, tagline         |
| Nav     | blue primary    | bottom border | Bottom mobile nav bar with white icons        |
| Content | light neutral   | grey divider  | Card-based sections (About, Works, Events)    |
| Cards   | off-white       | grey 1px      | Spacious padding, subtle 1px border           |
| Footer  | muted light     | top border    | Contact info, links, minimal                  |

## Spacing & Rhythm

Spacious density: 32px section gaps, 16px card padding, 12px label-to-input gutters. Generous whitespace signals professionalism; breathing room aids scannability.

## Component Patterns

- Buttons: Primary (blue bg, white text), Secondary (white bg, blue text, border), Accent (amber bg, dark text) — 8px radius, 12px h-padding
- Cards: 12px radius, 16px padding, 1px grey border, subtle shadow
- Badges: 20px height, 8px radius, semantic colors (green=completed, orange=ongoing, grey=inactive)
- Forms: 40px input height, 8px radius, 1px border, blue focus ring

## Motion

- Entrance: Cards fade in 200ms on section scroll; form inputs scale 150ms on focus
- Hover: Buttons darken primary color 80ms; card underline on dark text hover
- Decorative: Smooth 300ms transitions on all interactive elements via `.transition-smooth`

## Constraints

- No gradients, no layered blur effects—clarity first
- High contrast text (dark on light, white on dark) across all sections
- Mobile-first: Bottom nav always visible, responsive card grid above
- Accent color used sparingly—only action CTAs (Participate, Register, Submit)
- 8px or 12px radii only; no 4px, no full rounded

## Signature Detail

Deep blue primary with warm amber accents creates visual hierarchy between interface chrome (nav, headers) and constituent participation (buttons, CTAs)—professional yet actionable.

