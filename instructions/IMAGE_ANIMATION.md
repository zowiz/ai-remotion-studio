# Phase 1 — Image animation

The user uploads a still image. Recreate its content in Remotion as editable graphics; do not simply animate the source image as a whole.

## Analyse
Record all visible text, values, labels, icons, chart geometry, colours, alignments, spacing, and hierarchy. Do not guess unclear text: flag it.

## Recreate
Use editable HTML text, SVG, and shapes wherever practical. Use real image assets for elements where recreation would materially reduce fidelity. Keep the original image in `source/` for comparison only.

## Animate
Select only elements whose movement improves comprehension. Keep the rest still. Preserve a readable final hold.

## Duration
Default 5–7 seconds; allowed range 3–9 seconds, selected according to complexity and reading time.

## Report
Create `recreation-report.md` with:
- recreated elements and any omitted/altered details;
- fonts and icon sources;
- animation sequence and timing;
- fidelity limitations or unresolved ambiguities.
