# Image analysis — 5-year investment ranking

## Source
- File: `Gemini_Generated_Image_a124ef4a11894e65.webp`
- Dimensions: 756 × 1344 px
- Aspect ratio: 9:16
- Format/mode: WebP, RGBA
- Output canvas: 1080 × 1520 px, 30 fps
- Source and output aspect ratios differ; a full-canvas re-layout is required.

## Composition
A vertical financial leaderboard. A two-line title block sits above seven white pill-shaped ranking cards. Each card contains a rank number, a category icon, an investment label, a bold final value with annualised return/multiple, and a horizontal progress bar. A separate comparison strip and small disclaimer sit below the cards.

## Text and data transcription

**Heading**
- `5 Saal Mein ₹1 Lakh Ki Value (भारत में)`
- `5Y Lumpsum · Direct/Benchmark · Dec 2026`

**Rows**

| Rank | Label | Final value | Return / multiple |
|---:|---|---:|---:|
| 01 | Small Cap Mutual Funds | ₹2.70 Lakh | 22.0% · 2.70x |
| 02 | Mid Cap Mutual Funds | ₹2.54 Lakh | 20.5% · 2.54x |
| 03 | Silver | ₹2.22 Lakh | 17.3% · 2.22x |
| 04 | Gold | ₹2.08 Lakh | 15.8% · 2.08x |
| 05 | Nifty 50 Index | ₹1.98 Lakh | 14.6% · 1.98x |
| 06 | Large Cap Mutual Funds | ₹1.94 Lakh | 14.2% · 1.94x |
| 07 | Bank FD (Pre-Tax) | ₹1.40 Lakh | 7.0% · 1.40x |

**Comparison strip**
- `Top vs FD Gap: +₹1.30 Lakh · Base: ₹1,00,000`

**Small footer**
- The small grey disclaimer is not reliably legible at the supplied preview resolution. It appears to be an illustrative-benchmark / past-performance disclaimer; exact wording is unresolved and is not reproduced as verified text.

## Visual properties
- White, wide rounded cards on a transparent/dark-preview source canvas.
- Dark near-black investment labels; bold dark final values.
- Muted blue-grey rank numbers and category icons.
- Progress bars use red for rank 1, orange for ranks 2–3, and blue for ranks 4–7, over a pale grey track.
- Compact comparison strip at the bottom.
- No actual repository reference images were available for inspection in this pass; the supplied source image is the visual reference.

## Standard 1080 × 1520 adaptation
The source is 9:16 (756 × 1344); the target is 27:38 (1080 × 1520). The source is not stretched, cropped, or letterboxed. Its components are recreated and reflowed across the wider target canvas:
- Keep the title/subtitle at the top with a strong left-aligned hierarchy.
- Expand ranking cards to use the available width.
- Preserve each row's order and the relationship between its label, value, and bar.
- Use a consistent full-width card column and balanced vertical spacing.
- Keep the comparison strip and disclaimer below the seventh row.
- Preserve all source information; do not add an artificial crop or aspect-ratio padding.

## Element inventory
- `title-main`: headline text; editable text; static.
- `title-subtitle`: subtitle; editable text; static.
- `rank-row-01` … `rank-row-07`: seven composite cards; editable SVG/HTML shapes and text; sequential reveal.
- `rank-bar-01` … `rank-bar-07`: progress bars; editable shapes; grow animation.
- `comparison-strip`: bottom comparison strip; editable shape/text; reveal after rows.
- `footer-disclaimer`: unresolved source wording; not fabricated.

## Uncertainties
1. Exact tiny disclaimer wording cannot be confirmed from the supplied image. It is intentionally omitted from the recreated scene pending a sharper source.
2. Category icons are small and stylised. The recreation uses simple familiar glyphs; exact icon artwork may differ.
3. The chart bar lengths are interpreted as proportional to final value, with ₹2.70 Lakh as the maximum. This preserves the visual ranking relationship.
