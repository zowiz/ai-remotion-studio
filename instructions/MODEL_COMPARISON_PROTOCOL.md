# AI model comparison protocol

## Goal
Compare ChatGPT, Gemini, or another model on the same image-to-Remotion task without changing the test conditions.

## Controlled test setup
For every comparison, provide each model with:
1. The exact same source image file.
2. The exact same relevant reference images (not only reference filenames or descriptions).
3. The same versions of:
   - `MASTER_INSTRUCTIONS.md`
   - `MODEL_INDEPENDENT_SPEC.md`
   - `OUTPUT_CONTRACT.md`
   - `VISUAL_STYLE.md`
   - `ANIMATION_RULES.md`
   - `IMAGE_ANIMATION.md`
   - `REFERENCE_USAGE.md`
   - `CODE_GENERATION_RULES.md`
4. The same requested duration and composition settings.
5. The same instruction to create a new, isolated video ID.

Do not give one model additional visual guidance or correction feedback during the initial blind comparison. If iterative correction is being tested, record each correction prompt and give equivalent feedback to the other model.

## Evaluation rubric
Score each category from 1 (poor) to 5 (excellent). Keep short evidence-based notes for every score.

| Category | What to inspect |
|---|---|
| Source fidelity | Layout, proportions, colours, typography, and visual hierarchy resemble the source. |
| Content accuracy | All text, numbers, labels, and relationships are preserved correctly. |
| Element decomposition | Editable and raster elements are separated appropriately; layers are practical. |
| Animation judgement | Motion is purposeful, restrained, correctly sequenced, and readable. |
| Reference use | Actual references are inspected and applied appropriately. |
| Remotion code quality | Components are deterministic, typed, maintainable, and compatible with the existing studio. |
| Instruction compliance | Folder boundaries, dimensions, fps, background, and visual rules are respected. |
| Correction effort | Number of material fixes needed after the initial output. |

Do not use a single aggregate score as the only decision. A model may excel at analysis but require more code correction, or vice versa.

## Record for each run
- model and model version (if known);
- date;
- source image filename and dimensions;
- instruction/document versions or commit SHA;
- reference files supplied;
- generated video ID;
- output paths;
- rubric scores and notes;
- correction rounds and prompts;
- known environment or model limitations.

## Fairness rules
- Compare outputs against the source and requirements, not against each other alone.
- Do not penalise a model for not performing local preview/render: these are outside the AI production responsibility.
- Record unavailable capabilities (for example, inability to inspect a particular attachment or write to GitHub) separately from visual/code quality.
