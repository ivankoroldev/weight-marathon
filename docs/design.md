# Design

Brief: a weight-loss marathon menu people open on their phone in the kitchen or the shop.
The main job of the first screen is to answer "what do I eat today" in one glance and let
people flip between 28 days.

## Tokens

| Token             | Light     | Dark      | Role                                      |
| ----------------- | --------- | --------- | ----------------------------------------- |
| `--paper`         | `#F6F7F2` | `#1E1621` | Background, a cool kitchen-tile white     |
| `--ink`           | `#3A2340` | `#F1ECF2` | Text, a deep plum instead of grey-black   |
| `--muted`         | `#76697A` | `#A99BAD` | Snacks, notes, secondary text             |
| `--grapefruit`    | `#D9434F` | `#FF7A83` | The one accent: day numeral, selected day |
| `--cucumber`      | `#2F6B48` | `#82C79A` | Done state, recipe links                  |
| `--cucumber-soft` | `#DCEBDF` | `#263A2F` | Background of a completed calendar day    |
| `--line`          | `#DCD8CC` | `#3E3243` | Dotted leaders, calendar cell borders     |

Type

- **Unbounded** (variable) — the day numeral and the app title only. Wide, round, food-label feel.
- **Golos Text** (variable) — everything else. Made for Cyrillic UI text.
- Scale: 17 px base, ratio 1.25. Amounts use tabular figures so they line up.

## Layout

One left-aligned column, max 34 rem, same on phone and desktop.

```
Марафон схуднення                 28 днів
Пн Вт Ср Чт Пт Сб Нд
 1  2  3  4  5  6  7      <- 4×7 grid, the marathon really is 4 weeks
 8  9 10 11 12 13 14
...
17   Середа                <- huge grapefruit numeral, the one bold thing
     тиждень 3
Сніданок
  Яйця ................ 2 шт     <- restaurant-menu dotted leaders
  Овочі ............. 150 г
Перекус                          <- smaller and muted: snacks are secondary
  ...
[Попередній день]   [Наступний день]
```

## Tracking (start date and done days)

- No start date yet: a setup screen asks «Коли починаєш?» in the big Unbounded grapefruit type,
  with three large presets (today, tomorrow, next Monday) and a native date input.
- The calendar columns are real weekdays; day 1 shifts into the weekday of the start date.
- Colour carries the state: grapefruit is "to do / selected", cucumber is "done".
  When a day is marked done its big numeral turns from grapefruit to cucumber.
- Calendar cells: today has a thick grapefruit ring, done days a soft cucumber fill and a tick,
  future days muted text, selected day a solid fill.
- A thin progress bar under the masthead: cucumber for done days over a faint fill for days
  already passed, so missed days show as the gap between them.
- The bottom bar sits under the thumb: square prev/next chevrons and one wide
  «День виконано» toggle with a checkbox. Future days cannot be marked («Ще попереду»).
- Mobile first: every tap target is at least 44 px, bottom bars respect the safe area,
  hover styles only on devices that hover.

## Theme

- Light and dark share one set of tokens, switched by `data-theme` on `<html>`.
- First visit follows the system setting; the sun/moon button in the masthead overrides it
  and the choice is remembered on the device.
- A tiny inline script in `index.html` sets the theme before the first paint, so dark mode never flashes light.

## Principles

- Spend boldness once: the day numeral. Everything else is quiet text on paper, no cards.
- Read like a printed menu: names left, amounts right, dotted leaders between.
- Main meals lead, snacks step back.
- Reconstructed data is marked honestly: day 19 and the cut-off dinners were composed from
  neighbouring days, so they get a dashed calendar cell and a dashed-border note; supplemented
  recipes say what was added.
- Motion only answers actions: the recipe panel opens, nothing animates on load.
- Quality floor: works at 320 px, visible keyboard focus, arrow keys switch days,
  `prefers-reduced-motion` respected.

Avoided defaults: cream + terracotta, black + acid accent, card grids with soft shadows,
all-caps eyebrow labels, arrows glued to button text.
