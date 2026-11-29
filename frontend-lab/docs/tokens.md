# Design Tokens

Design tokens are reusable values used throughout the application
to maintain consistent colors, spacing, typography, and styles.

Our application uses CSS variables to support both light and dark themes.

## Color and Radius Tokens

| Token                | Light Value | Dark Value | Usage                                 |
| -------------------- | ----------- | ---------- | ------------------------------------- |
| `--bg`               | `#f8fafc`   | `#0b1220`  | Main application background           |
| `--surface`          | `#ffffff`   | `#131c2e`  | Cards and navigation backgrounds      |
| `--text`             | `#0f172a`   | `#e2e8f0`  | Main text color                       |
| `--muted`            | `#64748b`   | `#94a3b8`  | Secondary text and descriptions       |
| `--primary`          | `#0ea5e9`   | `#38bdf8`  | Primary buttons and highlights        |
| `--primary-contrast` | `#ffffff`   | `#06202e`  | Text displayed on primary backgrounds |
| `--border`           | `#e2e8f0`   | `#243049`  | Borders and dividers                  |
| `--radius`           | `0.75rem`   | `0.75rem`  | Rounded corners of cards and buttons  |

## Typography

| Token         | Value                            | Usage                   |
| ------------- | -------------------------------- | ----------------------- |
| `--font-sans` | `"Inter", system-ui, sans-serif` | Application font family |

## Tailwind Utilities

These tokens are exposed through Tailwind CSS v4 using `@theme inline`.

| Tailwind Class          | Usage                   |
| ----------------------- | ----------------------- |
| `bg-bg`                 | Main background         |
| `bg-surface`            | Surface background      |
| `text-fg`               | Main text               |
| `text-muted`            | Secondary text          |
| `bg-primary`            | Primary background      |
| `text-primary-contrast` | Primary background text |
| `border-line`           | Border color            |
| `rounded-card`          | Card border radius      |

## Theme Switching

The application uses the `data-theme` attribute to switch
between light and dark themes.

- Light theme: `data-theme="light"`
- Dark theme: `data-theme="dark"`

When the theme changes, CSS variables update automatically,
and all components using these tokens receive the new values.
