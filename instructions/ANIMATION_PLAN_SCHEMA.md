# Animation plan schema and planning rules

## Purpose
Provide a consistent, model-neutral representation of image analysis and motion decisions. This is a planning artefact, not executable Remotion code. Every model must use the same field meanings.

## Coordinate and timing conventions
- Canvas: 1080 × 1520 pixels, 30 fps.
- Element bounds use normalised coordinates from 0 to 1, measured from the top-left: `x`, `y`, `width`, `height`.
- Bounds are estimates unless measured directly; include a confidence value.
- Time is expressed in seconds and frames. At 30 fps, frame = seconds × 30. Use integer frame values in the final plan.
- The total duration must be 3–9 seconds. Include a final readable hold.
- The plan must not imply that preview or rendering has been performed.

## Required plan structure

The analysis and plan must be delivered as a structured object with these top-level sections:

```json
{
  "schemaVersion": "1.0",
  "videoId": "video-001",
  "source": {
    "filename": "original-image.png",
    "width": 1080,
    "height": 1520,
    "aspectRatio": "27:38",
    "orientation": "portrait"
  },
  "composition": {
    "summary": "Short description of the overall composition",
    "readingOrder": ["title-main", "chart-main", "source-note"],
    "background": "Description of visible source background",
    "dominantColors": ["#171719", "#1BA16F"],
    "safeAreaNotes": "Approximate margin and alignment observations"
  },
  "textAndData": [
    {
      "id": "title-main",
      "text": "Exact source text",
      "language": "en",
      "role": "headline",
      "confidence": "high",
      "notes": ""
    }
  ],
  "elements": [
    {
      "id": "chart-main",
      "description": "Grouped vertical bar chart",
      "kind": "chart",
      "bounds": {"x": 0.08, "y": 0.3, "width": 0.84, "height": 0.42},
      "implementation": "svg",
      "classification": "recreate-editable",
      "parentId": null,
      "confidence": "medium",
      "visualProperties": {
        "fill": ["#1BA16F", "#D98B16"],
        "stroke": null,
        "typography": null,
        "shape": "grouped vertical bars"
      },
      "notes": "Bounds are approximate."
    }
  ],
  "references": [
    {
      "path": "references/charts-and-graphs/example.png",
      "inspected": true,
      "aspectsUsed": ["bar geometry", "legend", "gridlines"],
      "notes": ""
    }
  ],
  "uncertainties": [
    {
      "elementId": "source-note",
      "issue": "Small text is not legible",
      "impact": "Could affect exact source attribution",
      "resolution": "Ask user for a higher-resolution image"
    }
  ],
  "animationPlan": {
    "durationSeconds": 6,
    "durationFrames": 180,
    "fps": 30,
    "finalHold": {"startFrame": 135, "endFrame": 180},
    "motions": [
      {
        "elementId": "chart-main",
        "action": "grow",
        "reason": "Reveal the comparison progressively",
        "startFrame": 24,
        "endFrame": 90,
        "from": "zero height at baseline",
        "to": "source-proportional final bar heights",
        "easing": "smooth deterministic interpolation",
        "notes": ""
      }
    ],
    "staticElementIds": ["title-main", "source-note"],
    "omittedMotion": [
      {
        "elementId": "title-main",
        "reason": "Keep the headline stable for immediate reading"
      }
    ]
  },
  "implementationNotes": {
    "fontRequirements": ["Google Sans", "Noto Sans Devanagari"],
    "iconRequirements": ["Font Awesome where suitable"],
    "assetRequirements": [],
    "knownLimitations": []
  }
}
```

## Allowed values

### Element kind
`text`, `shape`, `chart`, `diagram`, `icon`, `logo`, `photo`, `illustration`, `composite`, `other`.

### Implementation
`html-text`, `svg`, `remotion-shape`, `raster-asset`, `group`, `other`.

### Classification
`recreate-editable`, `retain-as-asset`, `static`, `animation-candidate`, `unresolved`.

### Confidence
`high`, `medium`, `low`.

### Motion action
Use a concise action such as `fade-in`, `slide`, `scale`, `grow`, `draw`, `reveal`, `rotate`, `transform`, or `none`. Explain the motion in plain language; do not rely on the action label alone.

## Planning rules
1. Every element ID must be unique and stable between analysis, animation plan, code, and recreation report.
2. Every motion must reference an existing element ID.
3. Every element not listed as animated must be accounted for as static, retained asset, or unresolved.
4. Motion must clarify hierarchy or explain information. Avoid decorative movement.
5. Do not animate every element. Prefer stable headings, labels, axes, footnotes, and dense data when motion would reduce readability.
6. Preserve chart baselines, scales, category order, and data relationships during animation.
7. A chart value should appear only when its related mark is sufficiently readable.
8. Keep all final values and essential labels visible for the final hold.
9. Sequence motion according to the reading order. Avoid simultaneous reveals that overload the viewer.
10. Ask before resolving ambiguities that could alter meaning. Do not encode guesses as facts.
11. Keep the animation within 3–9 seconds; adjust duration to complexity and actual reading time.
12. The source image is a reference for recreation, not a full-frame video layer.

## Validation before code generation
Before generating TSX, check:
- JSON is syntactically valid and conforms to the documented fields.
- Source dimensions and orientation are recorded.
- All visible text and values are transcribed or explicitly marked unclear.
- Element IDs are unique.
- Bounds are within the 0–1 canvas range.
- Every animation references a known element.
- Frame ranges are ordered and within the total duration.
- Final hold is non-empty and inside the composition duration.
- Reference paths are real files that were actually inspected; otherwise mark them unavailable.
- No unsupported visual effect conflicts with `VISUAL_STYLE.md`.
