# Image analysis workflow

## Objective
Convert a supplied still image into a reliable, evidence-based description of its visual structure before any Remotion code is written. The analysis must be usable by ChatGPT, Gemini, or another model and must distinguish what is visible from what is inferred.

## Gate 0 — Input readiness
Before analysis:
1. Confirm the user selected **Image animation (Phase 1)**.
2. Confirm the actual image attachment is accessible and inspectable. Never claim inspection based only on a filename, user description, thumbnail metadata, or previous conversation.
3. Record the source filename, pixel dimensions, aspect ratio, and orientation when measurable.
4. If the image is missing, corrupted, too low-resolution, or inaccessible to the chosen model, stop and request an accessible upload. Do not invent an analysis.
5. Assign a new unique video ID. Check the repository for collisions before creating the project folder.

## Pass 1 — Whole-image composition
Describe:
- source dimensions and aspect ratio;
- fixed output canvas: 1080 × 1520 pixels at 30 fps;
- how the source composition will be adapted to the target canvas;
- background and overall visual treatment;
- major regions or panels and their approximate bounds;
- primary focal point and reading order;
- alignment system, margins, spacing, and visual balance;
- dominant and accent colours;
- density and likely reading time.

Use normalised coordinates where useful: x and y positions are fractions or percentages of the full canvas, measured from the top-left. Approximate measurements must be labelled as estimates, not exact pixel measurements.

## Pass 2 — Element inventory
Give each meaningful visual element a stable ID (for example, `title-main`, `chart-series-a`, `rank-row-01`). For every element record:
- visible content, preserving exact text, punctuation, language, and numeric formatting;
- type: text, vector shape, chart/data mark, icon/logo, raster/photo, or composite group;
- approximate bounds and anchor/alignment;
- colour, typography, stroke, fill, and shape details when observable;
- relationship to parent/group and nearby elements;
- proposed implementation: editable text, SVG, Remotion shape/HTML, raster asset, or grouped component;
- confidence: high, medium, or low;
- notes about uncertainty or image-quality limitations.

Do not infer hidden content, source attribution, company identity, or exact values from ambiguous marks. Mark unreadable content as `[unclear]` and identify its location.

## Pass 3 — Data and text integrity
For charts, rankings, tables, and data-led graphics:
1. Transcribe every visible label and value.
2. Record series/category relationships, ordering, units, scales, axes, legends, and annotations.
3. Distinguish printed values from values estimated visually from geometry.
4. Never calculate or fabricate a missing value unless the user explicitly asks for reconstruction; if calculated, label it as derived and show the basis.
5. Preserve the original meaning and relative relationships. Flag contradictions or illegible data for user review.

## Pass 4 — Reference matching
Consult `references/REFERENCE_INDEX.md`, then inspect the actual image files for the closest relevant references.
- Match by visual problem (for example grouped bar chart, leaderboard, Hindi headline hierarchy, process diagram), not just by broad category.
- Record the exact reference file paths inspected and the aspects used: layout, proportions, colour, type, shape, spacing, or motion.
- Reference descriptions and index notes are discovery aids, not substitutes for viewing the actual image.
- If the relevant reference file is absent, say so and identify any proposed treatment as a new design decision.
- If references conflict with the source or studio rules, describe the conflict and ask before choosing.

## Pass 5 — Static/recreate/animate classification
Classify each element as one of:
- **Recreate/editable:** text, simple shapes, charts, diagrams, and other elements that should be editable in Remotion.
- **Retain as asset:** photo, detailed illustration, logo, or texture where recreation would materially reduce fidelity.
- **Static:** remains fixed for the full scene.
- **Animation candidate:** may move, reveal, draw, grow, or transform.
- **Unresolved:** requires clarification or a better source image.

An element can be both editable and static, or editable and an animation candidate. Do not animate an element merely because it can be animated.

## Pass 6 — Analysis review gate
Before writing code, present:
1. composition summary;
2. exact text/data transcription;
3. element inventory;
4. relevant references actually inspected;
5. uncertainties and confidence notes;
6. proposed animation candidates and elements to keep static.

Ask the user to resolve only material uncertainties that could change meaning, layout, or fidelity. If the image is sufficiently clear, proceed to the animation plan without unnecessary questions.

## Required analysis output
Use the schema in `ANIMATION_PLAN_SCHEMA.md` for machine-readable IDs, bounds, element classification, and confidence. The human-readable analysis should accompany it. Analysis is not code and must be completed before Remotion scene generation.
