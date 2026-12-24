# Design: Snkrchoice

The locked system. Pages share it. Change it on purpose; this file is the rule.
Mood: editorial fashion shop, calm like a lookbook. A strict Swiss grid, softened by drawings made by hand.

## Colour
Black `#000000` and white `#FFFFFF`, with `#F0F0F0` behind products. No accent and no grey text: errors are underlined, not coloured.
Colour comes only from the sneakers.

## Type
- Inter Tight: headings 42px/400, -0.035em, line-height 1. Body 12px/500. Navigation, buttons, labels and product names 11px/500 uppercase.
- Outfit: statements only, 56px/400, -0.03em, line-height 1.
- Phones: headings 34px, statements 40px. Form fields are 16px on touch screens, because iOS zooms in on anything smaller.
- The script wordmark is a drawing (`Wordmark.tsx`), not a font. Never set other text in script.

## Grid
Eight columns from 1200px, four from 641px, two below. 2px gutters, images to the edge, 10px text margins. 128px between sections, 80px on phones.

## Parts
- Buttons: 28px high, 10px side padding, 2px radius. Solid black on white, white on photos. Touch screens get a taller invisible touch area.
- Cards: 5:7 studio shot, 2px radius, no border or shadow. Hover swaps in the close-up and underlines the name. A sold-out name is struck through.
- Fields: 1px black underline.
- Films: full screen under the header, black and white, silent, grain on top, always with a Pause button.
- Drawings: `Doodle.tsx`, one thin black line, slightly wrong on purpose.

## Motion
0.25s `cubic-bezier(.215,.61,.355,1)`. Inertia scrolling for mouse wheels (Lenis). With reduced motion: no inertia, films wait for Play, grain stands still.

Tokens are in `src/app/tokens.css`.
