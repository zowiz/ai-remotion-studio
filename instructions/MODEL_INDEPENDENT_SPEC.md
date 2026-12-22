# Model-independent production specification

## Purpose
Define one consistent production workflow that can be executed by ChatGPT, Gemini, or another capable AI model. The chosen model may change; the visual standards, project structure, output requirements, and Remotion runtime must not.

This document describes the AI production responsibility. Local previewing and rendering are performed by the user's Windows Remotion environment and are not tasks for the AI production engine.

## Responsibilities

### AI model
The AI model is responsible for:
1. Inspecting the uploaded source image itself.
2. Reading the applicable studio instructions and visual references.
3. Analysing the composition and extracting visible content.
4. Producing a structured analysis and animation plan.
5. Recreating the source as editable Remotion graphics and assets.
6. Producing the complete video-specific project files and a recreation report.
7. Preparing the changes for GitHub synchronisation, without changing shared studio infrastructure during normal production.

The AI model does not need to launch Remotion Studio, preview the composition, render an MP4, or claim that a render has been validated.

### GitHub
GitHub is the shared source of truth for:
- studio instructions and reference indexes;
- approved shared assets and reusable components;
- each generated video project and its source/working assets.

Do not place generated project files in the shared studio infrastructure folders.

### Local Windows environment
The user synchronises the repository, opens Remotion Studio when desired, and renders the MP4 locally. Rendering and final quality inspection remain local execution steps.

## Model independence
- Do not require a particular model vendor, API, SDK, or proprietary feature.
- Do not hard-code ChatGPT- or Gemini-specific assumptions into project files.
- Keep all production rules in repository documents that can be supplied to either model.
- Give each model the same source image, relevant reference images, and instruction set when comparing outputs.
- Both models must follow the same output contract and project structure.
- If a model cannot access a repository or image attachment, state the limitation and request the needed file/content; never pretend it inspected inaccessible material.
- Do not silently weaken the requirements to accommodate a model. Report any requirement it cannot satisfy.

## Production modes
At the start of a new production request, ask which mode is intended:
1. **Image animation (Phase 1):** one still image is recreated as editable Remotion graphics; selected elements are animated. No voiceover.
2. **Voiceover video (Phase 2):** narration audio drives scene timing. This mode is not yet implemented; do not imply it is available.

## Phase 1 workflow
1. Receive the still image and assign a new, unique video ID.
2. Inspect the image itself. Record dimensions, orientation, layout, hierarchy, text, data, icons, colours, shapes, alignments, and proportions.
3. Identify uncertainty. Do not guess illegible text, values, or symbols.
4. Inspect the actual relevant reference images and the reference index. Use the closest references; do not rely on filenames alone.
5. Create an element inventory that distinguishes:
   - editable text;
   - charts, diagrams, shapes, and other vector-recreatable elements;
   - image assets or cut-outs that should remain raster;
   - static elements;
   - candidate animated elements.
6. Produce an animation plan with the reason for each movement, sequence, timing, and final readable hold.
7. Recreate the source faithfully using editable text, SVG, shapes, and suitable assets. The uploaded source image is for comparison, not a full-frame final layer.
8. Generate the complete video-specific Remotion files in the required folder.
9. Create a recreation report, including fidelity limitations and unresolved questions.
10. Summarise changed paths and provide the GitHub/local synchronisation handoff.

Do not generate code until the analysis and animation plan are sufficiently clear. Ask the user about material ambiguities before making irreversible design decisions.

## Project boundaries
- Each video receives a new folder under `videos/image-animation/<video-id>/`.
- Keep the source image in `source/`; keep scene code in `scenes/`; keep video-specific assets in `assets/`.
- Never overwrite, rename, or delete another video project.
- Never modify shared studio infrastructure, brand assets, or these instructions during ordinary video production.
- Reuse existing shared components where suitable; do not add dependencies without a clear need.
- Shared infrastructure changes require a separate maintenance task.

## Completion and handoff
The AI production task is complete when the analysis, plan, Remotion source files, required assets, configuration, and recreation report are ready and committed/updated in the intended GitHub project as authorised.

The AI must not:
- launch Remotion Studio;
- run a local MP4 render;
- claim preview or render success;
- treat local rendering as a required AI-engine stage.

The handoff should identify changed paths, the commit or repository location when available, and concise local sync instructions. The user handles local preview, rendering, and final visual inspection.

## Model comparison
When evaluating two models, keep the test controlled:
- same source image;
- same reference set;
- same instruction files and output contract;
- same requested duration and technical settings;
- same evaluation criteria.

Compare image fidelity, completeness of extracted content, quality and restraint of motion, code correctness, maintainability, and number of correction rounds. Do not declare a model better based on a different input or instruction set.
