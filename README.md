# Royal Training Center — Website Concept

A cinematic, motion-first redesign concept for **ROYAL Training Center** (مجموعه ورزشی رویال), a gold-certified gym in Golsar Tower, Rasht.

**Live demo:** https://loopayeh.github.io/royal-tc/

> Front-end concept only. All content is sourced from the official website [royaltc.ir](https://royaltc.ir) and the public Instagram profile [@royaltcir](https://instagram.com/royaltcir). No prices, statistics, or claims were invented.

---

## Highlights

- **Persian-first art direction** — expressive Lalezar headlines, Estedad for sturdy UI/stats, Vazirmatn body, Anton poster type for Latin words and numbers, on a charcoal / gold / crimson palette.
- **Programs Explorer (Equinox-inspired editorial index)** — six disciplines in a big interactive index; hover, focus or tap swaps a full preview stage, copied-in Persian details and accent tone. Dedicated stages for Pilates Reformer (paper editorial frame) and EMS (animated electric waveform).
- **Editorial watermarks & oversized footer wordmark** — huge outlined section words (PROGRAMS, TWO HALLS, FACILITIES…) and an edge-to-edge gradient **ROYAL** footer close.
- **Bilingual kinetic ticker** — Persian disciplines paired with condensed English labels.
- **Lenis + GSAP ScrollTrigger** — buttery inertial scrolling wired into scroll-driven scenes.
- **Cinematic preloader & hero** — logo progress counter, clip-path curtain, line-by-line headline reveal, rotating stamp, floating cards, pointer parallax and a canvas ember field.
- **Word-by-word masked headlines** — every section title rises word by word without breaking Persian letter joining.
- **Pinned scroll-scrubbed manifesto** — "MORE THAN A GYM" illuminates word by word as you scroll.
- **Pinned horizontal gallery** — 15 real gym photos travel horizontally, with progress bar, counter and a keyboard-friendly lightbox.
- **Clip-path image reveals** for the about collage, halls, amenities and coach cards.
- **Real interactions** — weekly schedule tabs with today highlight, live open/closed status based on Tehran time, coach detail dialogs, FAQ accordions, magnetic buttons, spotlight cards, 3D-tilt seals and a custom cursor.
- **Conversion details (inspired by Barry's / F45 / SamFit)** — a friendly three-step “HOW TO START” strip in Contact and a sticky mobile action bar (Call / Instagram / Directions).
- **Accessible & resilient** — reduced-motion mode, keyboard-operable tabs/dialogs/lightbox, focus states, no-JS content fallback, and fallbacks when GSAP is unavailable.
- **Self-contained** — fonts, images, GSAP, ScrollTrigger and Lenis are all hosted locally. No build step.

---

## Sections

1. Hero — «اینجا، قدرت شکل می‌گیرد.»
2. About & Gold Certification (ویژه طلایی ۱۴۰۲)
3. Programs Explorer — bodybuilding, Pilates Reformer, boxing/kickboxing, TRX, EMS, fitness & cardio
4. Two halls & weekly schedule — men's and women's halls
5. Beyond training — healthy buffet, InBody, lockers, showers, vanity area
6. Coaches — 4 male coaches with photos + 9 female coaches with detail dialogs
7. Instagram — real posts and reels from @royaltcir
8. Manifesto — pinned word-by-word statement
9. Gallery — 15 real photos in a pinned horizontal scroller
10. FAQ
11. Contact & map — real phone, address, email and social links
12. Footer

---

## Tech stack

- HTML5, modern CSS (custom properties, grid, `clip-path`, logical properties)
- Vanilla JavaScript
- [GSAP 3.12.5](https://gsap.com/) + [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Lenis 1.3.11](https://github.com/darkroomengineering/lenis) (MIT)
- Self-hosted fonts: Vazirmatn, Lalezar, Oswald, Anton, Estedad (SIL Open Font License)
- Map: static OpenStreetMap tiles © OpenStreetMap contributors (ODbL)

---

## Run locally

No build required — serve the folder with any static server:

```bash
python -m http.server 4791
# open http://127.0.0.1:4791/
```

---

## Content sources

- Official site pages: home, about, contact, gallery, team and individual coach pages on [royaltc.ir](https://royaltc.ir).
- Public Instagram profile [@royaltcir](https://instagram.com/royaltcir): bio, highlights (Reformer, InBody, hours, coaches, …) and posts/reels embedded as links.
- Photography and brand mark belong to Royal Training Center; this concept is a non-official proposal for presentation purposes.
