# AI Remotion Studio

A local-first, AI-assisted Remotion production studio. AI prepares video-specific scene code; the local Windows machine validates and renders it.

## Current build stage

**Foundation / Phase 1:** recreate a supplied still image as editable 2D Remotion graphics, then animate selected elements.

**Phase 2 (planned):** create voiceover-led scenes synced to supplied narration. Voice generation and narration tooling are intentionally deferred.

## Production rules

- **Global output canvas: 1080 × 1400 pixels**, 30 fps, MP4. This is the default for every new project and composition unless the user explicitly requests different dimensions.
- Phase 1 duration: usually 5–7 seconds; choose 3–9 seconds based on complexity and reading time.
- Background: a fixed brand background, baked into the rendered video.
- Visual language: flat 2D only. No shadows, 3D, bevels, gradients, or artificial lighting.
- English type: Google Sans; Hindi: Noto Sans Devanagari (font files and licensing to be verified before bundling).
- Icons: Font Awesome.
- Use reference images as the primary visual guide. Do not invent decoration or simplify important information.
- Every video has its own folder. Never overwrite another video.
- Normal video generation must not modify studio infrastructure, brand assets, or permanent instructions.

## Repository map

- `instructions/` — stable rules for AI-assisted production.
- `brand/` — approved background, fonts, and identity assets.
- `references/` — curated visual examples and index.
- `studio/` — shared Remotion engine and reusable components.
- `videos/image-animation/` — individual still-recreation projects.
- `videos/voiceover/` — reserved for Phase 2.
- `output/` — local renders; ignored by Git.

## Local setup

Use Node.js 20 LTS or a compatible supported Node release.

```powershell
cd studio
npm install
npm run studio
```

Render commands and project validation will be added after the first local preview is verified.

## Status

This is the initial foundation. The approved background image, reference files, font files, full video-project generator, validation script, and render command are not yet installed.
