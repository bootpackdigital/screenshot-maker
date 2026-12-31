# Screenshot Maker Design System

## Palette & Tokens

Defined in [src/app/globals.css](src/app/globals.css) via CSS custom properties (`color-scheme: light dark`) and exposed to Tailwind v4 through `@theme inline`.

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--background` | `#f7f7fb` | `#020617` | Page canvas |
| `--foreground` | `#020617` | `#f1f5f9` | Primary headings and body ink |
| `--surface` | `#ffffff` | `#0f172a` | Elevated containers and cards |
| `--surface-sunken` | `#ffffff` | `#020617` | Inputs, checkboxes, bands, and footers |
| `--border` | `#e2e8f0` | `rgba(255, 255, 255, 0.1)` | Hairlines and section dividers |
| `--border-strong` | `#cbd5e1` | `rgba(255, 255, 255, 0.2)` | Interactive input and button borders |
| `--muted` | `#475569` | `#94a3b8` | Secondary copy (≥ 4.5:1 on canvas/surface) |
| `--accent` | `#4f46e5` | `#4f46e5` | Primary action fill and focus rings |
| `--accent-hover` | `#4338ca` | `#5b55f0` | Hover fill for primary actions (≥ 4.5:1 with white text) |
| `--accent-text` | `#4338ca` | `#818cf8` | Links, brand mark, parameter names |
| `--accent-ring` | `rgba(79, 70, 229, 0.16)` | `rgba(129, 140, 248, 0.24)` | Selection tint and input focus rings |

## Typography

- **Sans (`--font-sans`):** `IBM Plex Sans` (400, 500, 600, 700), loaded via `next/font/google` in [src/app/layout.tsx](src/app/layout.tsx).
- **Mono (`--font-mono`):** `IBM Plex Mono` (400, 500), used strictly for API routes, query parameters, URLs, and step/table numbers (`tabular-nums`).
- **Heading & Copy Rules:** Headings use `text-balance` and tight tracking floored at `-0.035em`. Body paragraphs use `text-pretty`. No uppercase kicker labels above headings.

## Interactive & Accessibility Standards

- **Touch targets:** Interactive controls, links, and disclosure summaries maintain a `44px` minimum height (`min-h-11`).
- **Focus visibility:** All interactive elements use `focus-visible:outline-2 focus-visible:outline-offset-2` with `--accent` / `--accent-text`, preserving `forced-colors` outlines.
- **Custom controls:** Custom checkboxes render an explicit checkmark SVG alongside checked fill; `<select>` fields include a visible chevron icon.
- **Motion:** Transitions include `motion-reduce:transition-none`.
- **Contrast:** Body copy, helper copy, primary button hover states, code operators, and placeholders meet WCAG AA (≥ 4.5:1) in both light and dark color schemes.
