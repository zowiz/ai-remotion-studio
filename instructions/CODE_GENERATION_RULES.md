# Code generation rules

- Default every Remotion composition and project config to **1080 × 1400 pixels at 30 fps**. Treat this as a global studio rule; only use another canvas when the user explicitly asks for it. Keep `studio/src/Root.tsx` composition dimensions and each project's `video-config.ts` in sync.

- Generate video-specific code only inside the relevant `videos/<mode>/<video-id>/` folder.
- Do not modify shared engine, theme, brand assets, or instructions during normal video creation.
- Use Remotion frame-based timing; avoid CSS or browser animations that are not deterministic in a render.
- Use explicit, stable component names and typed props.
- Keep source images and supporting assets inside the video folder.
- Avoid unnecessary dependencies. Prefer existing studio components.
- Preserve all source text and data exactly unless the user requests an edit.
- Generate source code that is designed to typecheck and render in the existing local studio, but do not claim local validation, preview, or rendering unless those actions were actually performed in the user's environment and verified by the user.
- Local TypeScript checks, Remotion Studio preview, and MP4 rendering are execution/handoff steps for the user's Windows environment; they are not part of the AI production engine.
- Never replace another video's files or reuse its output path without confirmation.
