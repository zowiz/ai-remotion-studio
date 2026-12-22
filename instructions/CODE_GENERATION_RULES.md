# Code generation rules

- Generate video-specific code only inside the relevant `videos/<mode>/<video-id>/` folder.
- Do not modify shared engine, theme, brand assets, or instructions during normal video creation.
- Use Remotion frame-based timing; avoid CSS or browser animations that are not deterministic in a render.
- Use explicit, stable component names and typed props.
- Keep source images and supporting assets inside the video folder.
- Avoid unnecessary dependencies. Prefer existing studio components.
- Preserve all source text and data exactly unless the user requests an edit.
- Validate TypeScript and render a preview before claiming completion.
- Never replace another video's files or reuse its output path without confirmation.
