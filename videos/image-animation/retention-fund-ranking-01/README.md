# Retention-focused fund ranking template

- Video ID: `retention-fund-ranking-01`
- Composition: `RetentionFundRanking`
- Output: 1080 × 1400, 30 fps, 18 seconds
- Scene: `scenes/MainScene.tsx`

## Retention sequence
- 0–0.8s: question-led hook and subtitle entrance.
- 0.8–5.5s: five staggered fund-card reveals.
- Each card animates its corpus counter and progress bar after the name appears.
- 7s: secondary payoff card appears.
- 11s: payoff card switches to the studio's brand red for a final emphasis beat.

## Editable content
Update the `FUNDS` array, title, subtitle, and payoff copy in `scenes/MainScene.tsx`. The composition uses the shared studio background, theme colors, fonts, and SFX.

## Important publishing checks
The fund names, CAGR values, corpus figures, and step-up payoff are demonstration content copied from a supplied reference, not verified investment data. Before publishing, replace them with sourced figures, state the common as-of date and CAGR period, and recalculate the SIP corpus using a clearly stated monthly cash-flow convention. Do not imply that historical CAGR is a guaranteed future return.
