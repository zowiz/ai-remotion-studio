# Common output contract

Every model producing a Phase 1 image-animation project must deliver the same set of artefacts. This contract is vendor-neutral.

## Required deliverables

For each new video, create:

```text
videos/
  image-animation/
    <video-id>/
      README.md
      video-config.ts
      analysis/
        image-analysis.md
        animation-plan.json
      source/
        original-image.<ext>
      scenes/
        MainScene.tsx
      assets/
        ...
      recreation-report.md
```

Additional scene/component files may be added inside this video folder when needed. Do not modify shared studio files for a normal video request. Use `IMAGE_ANALYSIS_WORKFLOW.md` and `ANIMATION_PLAN_SCHEMA.md` to produce the analysis artefacts.

## Required analysis before code

Create `analysis/image-analysis.md` and `analysis/animation-plan.json` before generating TSX.

The human-readable analysis must include:
- source image dimensions and aspect ratio;
- overall layout and reading order;
- exact visible text and numeric values, preserving language and punctuation;
- inventory of visual elements and their approximate positions/proportions;
- colour and typography observations;
- unclear or unreadable details, explicitly marked;
- relevant reference images actually inspected and what was borrowed from them;
- confidence and distinction between observed facts and estimates.

The structured plan must conform to `ANIMATION_PLAN_SCHEMA.md`. It must include unique element IDs, normalised bounds, element classification, reference paths, uncertainties, motion decisions, frame timing, static elements, and a final readable hold.

Separate observed facts from interpretation. Never invent missing text, data, logos, or source attributions.

## Required animation plan

For each animated element, state:
- stable element ID/name;
- what it is and where it appears;
- whether it is recreated as text, SVG, shape, or raster asset;
- intended movement or reveal;
- start and end timing in seconds/frames;
- why the motion helps comprehension.

Also list important elements that remain static and explain any intentional omissions. The final composition must remain readable for an adequate hold.

## video-config.ts
Export a typed configuration containing, at minimum:
- unique video ID;
- composition width and height (1080 × 1520);
- frame rate (30 fps);
- duration in frames;
- source image filename;
- scene entry component name.

Choose a duration in the 3–9 second range based on complexity and reading time. Typical guidance: 3–4 seconds for a simple graphic/headline, 5–7 seconds for a ranking/comparison, and 7–9 seconds for a detailed chart/infographic.

## Remotion source requirements
- Use deterministic frame-based Remotion animation.
- Use the existing shared background component and approved background asset; do not recreate or replace the brand background.
- Keep all meaningful source information and preserve its relationships and proportions.
- Prefer editable text, SVG, and shapes; use raster assets only when recreation would materially reduce fidelity.
- Preserve Hindi text and shaping; do not transliterate or rewrite.
- Use the existing studio theme and installed dependencies.
- Keep component names, props, and file paths explicit and stable.
- Do not use non-deterministic browser/CSS animations.
- Do not add packages unless essential; explain any proposed dependency.

## recreation-report.md
Include:
1. Source image summary.
2. Recreated elements and implementation type.
3. Text/data fidelity notes.
4. Fonts and icon sources.
5. References actually inspected.
6. Animation sequence and timing.
7. Static elements.
8. Deviations, limitations, and unresolved ambiguities.

## Completion response
Return:
- short analysis summary;
- animation-plan summary;
- complete list of created/changed repository paths;
- fidelity limitations;
- GitHub commit/link information when available;
- concise local sync handoff.

Do not claim TypeScript validation, preview, or MP4 rendering unless those actions were actually performed in the user's local environment and the user supplied the result. The AI model's output is source code and project files, not a rendered video.
