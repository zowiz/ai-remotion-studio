# Phase 1 — Image animation

The user uploads a still image. Recreate its content in Remotion as editable graphics; do not simply animate the source image as a whole.

## Mandatory workflow
1. Follow `IMAGE_ANALYSIS_WORKFLOW.md` to inspect and document the source image before writing code.
2. Use `ANIMATION_PLAN_SCHEMA.md` to create a structured analysis and animation plan with stable element IDs, normalised bounds, confidence, and frame timing.
3. Review material ambiguities with the user before code generation.
4. **Standard aspect-ratio adaptation:** the output composition is always 1080 × 1520 at 30 fps. When the source image has a different aspect ratio, do not stretch, crop, letterbox, or simply scale the entire source image to fit. Recreate and recompose its individual elements for the full 1080 × 1520 canvas. Preserve the source's visual identity, information, hierarchy, relative relationships, and recognisable layout while adjusting element sizes, spacing, alignment, and wrapping to suit the target canvas. This is the default practice for every future project, not a one-off exception. If the source already matches the target aspect ratio, still use the fixed canvas and preserve its composition.
5. Keep the original image in `source/` for reference only; do not use it as the final full-frame video layer.
6. Animate only selected elements whose movement improves comprehension. Keep the rest still and preserve a readable final hold.
7. Generate the complete video-specific project in `videos/image-animation/<video-id>/`; do not modify shared studio infrastructure.
8. Create `recreation-report.md` and include the analysis/plan artefacts or a clear summary of them.

## Analysis
Record dimensions, layout, reading order, exact visible text and values, labels, icons, chart geometry, colours, alignments, spacing, and hierarchy. Distinguish observations from estimates. Do not guess unclear text or data; flag it and record confidence.

## References
Inspect actual relevant reference images, not only filenames or index descriptions. Record the exact paths inspected and the visual properties used. If the relevant source reference is not present, say so and treat any new treatment as a proposed design decision.

## Duration
Default 5–7 seconds; allowed range 3–9 seconds, selected according to complexity and reading time. Use integer frame timing at 30 fps and retain a final readable hold.

## Report
Create `recreation-report.md` with:
- source image summary and dimensions;
- source-to-output aspect-ratio adaptation, including any layout changes;
- recreated elements and implementation type;
- exact text/data fidelity notes;
- references actually inspected;
- fonts and icon sources;
- animation sequence, element IDs, and frame timing;
- static elements and why they remain static;
- fidelity limitations, confidence concerns, and unresolved ambiguities.

Local previewing and rendering are performed by the user's Windows environment. Do not claim they were completed by the AI engine.
