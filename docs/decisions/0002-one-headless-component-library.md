# 0002: Radix is the one headless component library

Date: 2026-12-24. Status: accepted.

## Context

The dashboard already uses three Radix packages (dialog, dropdown menu, tooltip). The public site ships none: its sheet
and booking panel are the browser's own `<dialog>`, its questions are `<details>`. We compared Radix, Ark UI and Base UI
as the single base for dialogs, menus, tabs, selects, tooltips, popovers and comboboxes, and Park UI as a design layer.

## What we measured (2026-12-24)

Sizes are ours: esbuild, minified, gzip, React left out.

| | Radix | Ark UI 5.40.3 | Base UI 1.10.0 | Park UI |
|---|---|---|---|---|
| Licence | MIT | MIT | MIT | MIT |
| Dialog alone | 17.4 kB | 21.7 kB | 24.3 kB | not measured |
| Dialog, menu, tooltip, popover, tabs | 41.4 kB | 51.9 kB | 73.9 kB | not measured |
| Right to left | `DirectionProvider`, in use in our dashboard | locale provider | not tried here | from Ark |
| Combobox | no | yes | yes | from Ark |
| Styling | none, our Tailwind tokens fit | none, fits | none, fits | Panda CSS, does not fit Tailwind |
| Maintenance | dialog changed on npm on 2026-12-24; [one review](https://www.devtoolreviews.com/reviews/shadcn-ui-vs-radix-vs-ark-ui-component-library-comparison-2026) reports no stable release from August 2025 to June 2026 | changed 2026-12-10 | changed 2026-12-18 | preset last changed 2024-11 |

## Decision

Keep Radix, and add its packages one at a time when a screen needs one. It is the smallest, it already works in both
directions here, and a second library for the same job would be paid for twice.

The public site keeps `<dialog>` and `<details>`: they cost no script and give focus and Escape for free. Toasts stay with
sonner.

## Consequences

- No combobox in Radix. The search page is a plain field with a list under it, so nothing needs one today. The first
  screen that does reopens this decision, with Base UI first in line.
- Radix's slow year is the risk. Every use goes through `components/dashboard/ui/`, so a change touches one folder.
