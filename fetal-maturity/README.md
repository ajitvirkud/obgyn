# Antenatal Estimation of Fetal Maturity

An animated lecture deck by Prof. Ajit Virkud: 23 slides with motion graphics, built from the lecture script *Estimation of Fetal Maturity* and the supplied images.

![Contact sheet](preview/contact-sheet.jpg)

## Present it

Open `index.html` in Chrome, Edge or Safari (no server or internet needed; fonts and images are bundled).

| Key | Action |
| --- | --- |
| → · Space · PageDown · click right | next slide |
| ← · PageUp · click left | previous slide |
| Home / End | first / last slide |
| N | speaker notes (taken from the script) |
| F | fullscreen |

`index.html#9` opens slide 9 directly. Each slide's animations replay whenever you arrive on it.

## Contents

1. Title · 2. Gestational age ≠ fetal maturity · 3. What maturity includes · 4. Before ultrasound · 5. Organ by organ ·
6. Fetal lung maturity · 7. L/S ratio (animated curve) · 8. Reading the L/S ratio (gauge) · 9. Lamellar body count ·
10. Clements shake test · 11. Foam stability index · 12. Amniotic fluid turbidity · 13. Surfactant/albumin ratio ·
14. Lung tests at a glance · 15. Kidney & muscle mass · 16. Liver · 17. Skin (orange cells) · 18. The heart is the exception ·
19. Brain & CNS (CTG trace) · 20. Role of ultrasound · 21. Conclusion · 22. Remember · 23. Thank you

## Preview

- `preview/walkthrough.mp4`: every slide's entrance animation, about 3.4 s each (1280×720).
- `preview/slides/`: a still of each slide at 1920×1080.

To re-render after editing (needs Node with Playwright and ffmpeg):

```sh
node tools/stills.js "$PWD/index.html" /tmp/stills
mkdir -p /tmp/frames && node tools/film.js "$PWD/index.html" /tmp/frames
ffmpeg -framerate 20 -i /tmp/frames/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 23 preview/walkthrough.mp4
```

## Design

Colours follow the *Aurora Flow Bright* reference (deep indigo with drifting cyan, blue and violet light) and the type follows the font sample: Anton for condensed headlines, Inter Tight for text, pink tick bullets. Both fonts are under the SIL Open Font License.

## Edits made to the source text

- "650 m" in the optical density test corrected to **650 nm**.
- "Clemens" spelled **Clements** (John Clements' shake test).
- The radiological assessment card (slide 4) adds one line about fetal ossification centres, which the script names but does not describe.
