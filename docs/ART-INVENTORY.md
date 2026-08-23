# Art inventory (Workstream C)

Eleven canonical assets, delivered by the client in `public/art/` under inconsistent
working filenames. Each was opened, identified, renamed to its canonical name, and
optimised (resized to its real display ceiling, re-encoded, metadata stripped). The
originals (JPEG/PNG, 1.6–2.7 MB each) were removed after conversion — only the
optimised canonical files ship.

**Nothing is missing. All eleven canonical assets are present and usable.** One extra
twelfth file was supplied (a multi-scene concept montage) — it is not one of the
eleven and is preserved as reference, not shipped (see below).

## The figures

All figures share one visual language: a near-black/navy painterly **silhouette on a
warm cream ground**, with the brand terracotta/gold used only for thin concentric
"ripple" lines. The cream ground is **baked in and is not uniform** across the set
(sampled corners range from `#fff8f0` to `#e8dab9`), so figures are composited with
`mix-blend-mode: multiply` + a soft edge-feather rather than dropped on a flat cream
box — the near-white ground multiplies away on any light surface and the residual
seam is feathered out. No destructive background-removal was applied; the ripples and
brush texture are preserved intact. None benefited from SVG conversion — they are
textured, painterly raster, not flat vector.

| Canonical file | Depicts | Working filename | Source → optimised |
| --- | --- | --- | --- |
| `pillar-courage.webp` | Man seen from behind stepping through a lit doorway | `Stepping Into the Light.png` | 1086×1448 PNG 1.96 MB → 800×1067 WebP 22 KB |
| `pillar-communication.webp` | Two figures seated facing each other, one gesturing, circle between | `Silhouettes in Conversation Circle.png` | 1086×1448 PNG 1.71 MB → 800×1067 WebP 34 KB |
| `pillar-empathy.webp` | Standing figure attending to a seated figure, concentric ripples | `EMPATHY.jpg` | 1792×2400 JPEG 1.96 MB → 800×1071 WebP 21 KB |
| `pillar-self-awareness.webp` | Lone figure looking down at their own rippled reflection | `SELF-AWARENESS.jpg` | 1792×2400 JPEG 1.90 MB → 800×1071 WebP 11 KB |
| `pillar-consistency.webp` | Man walking in profile, faded echo-selves trailing behind | `CONSISTENCY.jpg` | 1792×2400 JPEG 1.82 MB → 800×1071 WebP 13 KB |
| `pillar-growth-mindset.webp` | Figure reaching up toward a branch shedding golden leaves | `GROWTH MINDSET.jpg` | 1792×2400 JPEG 1.62 MB → 800×1071 WebP 13 KB |

Pillar → file is derived in code: `pillar.toLowerCase().replace(/[ /]+/g, '-')`
(`SELF-AWARENESS` → `self-awareness`, `GROWTH MINDSET` → `growth-mindset`).

### Directional figures & RTL

Silhouettes are mirrored (`scaleX(-1)`) in the RTL subtree so they face **into** the
reading direction. Two are genuinely directional and were checked to read correctly
mirrored:

- **`pillar-consistency`** — walks **rightward** with echo-selves to its left. In RTL
  this MUST mirror so the walk reads as forward (leftward). Confirmed correct mirrored.
- **`pillar-courage`** — back-view stepping into a near-centred doorway; only weakly
  directional. Reads correctly either way; mirrored with the rest for consistency.
- `pillar-growth-mindset` reaches up-and-out; the rest are effectively symmetric.

## The state moments

| Canonical file | Depicts | Working filename | Source → optimised |
| --- | --- | --- | --- |
| `state-not-found.webp` | Figure standing at a fork where two paths diverge — lost | `NOT FOUND (404).jpg` | 2752×1536 JPEG 2.00 MB → 1600×893 WebP 13 KB |
| `state-arrival.webp` | Two chairs turned to face each other inside a terracotta circle — a seat held for you | `ARRIVAL (booking confirmed).jpg` | 2400×1792 JPEG 2.03 MB → 1600×1195 WebP 28 KB |
| `state-waiting.webp` | A single empty chair on faint ripples — no bookings yet | `WAITING (admin, empty bookings).jpg` | 1792×2400 JPEG 2.02 MB → 1200×1607 WebP 15 KB |
| `state-quiet.webp` | A closed envelope with a single ripple — a quiet inbox | `QUIET (admin, empty messages).jpg` | 2752×1536 JPEG 2.13 MB → 1200×670 WebP 6 KB |

## Open Graph

| Canonical file | Depicts | Working filename | Source → optimised |
| --- | --- | --- | --- |
| `og-backdrop.jpg` | Figure before glowing brand-colour rings on deep navy; right two-thirds intentionally empty for text | `SOCIAL CARD BACKDROP.jpg` | 2752×1536 JPEG 2.57 MB → 1200×630 JPEG 53 KB |

Kept as **JPEG** (not WebP) for social-scraper compatibility, sized to the OG
canonical 1200×630 (cover, anchored left so the figure and rings survive the crop).
The wordmark and per-page title are composited **in code** at serve time — never baked
into the image.

## Not shipped — concept reference

`State illustrations.jpg` (2752×1536, 1.92 MB) is a **multi-scene concept montage**
(a bowed figure, a walking trio inside faint rings, a seated conversation pair, a
standing figure looking up) — an exploration sheet, not one of the eleven deliverables
and not a single usable asset. It is **not shipped**; preserved optimised as
`docs/art-reference/concept-montage.webp` (29 KB) so the exploration isn't lost.

## Method

Optimised with `sharp` (already a project dependency): `resize({ fit: 'inside',
withoutEnlargement: true })` to each asset's real display ceiling, WebP `quality 80`
(OG JPEG `quality 82`, mozjpeg), metadata stripped by default. Total shipped art:
**~244 KB across 11 files**, down from ~22 MB of source.
