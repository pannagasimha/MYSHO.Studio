# Conversion review — 28 Dec 2026

Baseline: production deployment dpl_Anpbgx7mViCU9bMPhsnx1DtqpKRt. This folder contains replacement files derived from the actual deployed HTML and JavaScript, not the older repository main index.html. **Review only: do not deploy this directory by itself.** Overlay the files onto the full existing website source, retaining all media, CSS, GSAP, manifest, storyboard assets and snapshot/build configuration. Do not deploy over production until smoke tests pass.

## Files
- index.html: exact headline, subheading, CTAs; top-of-page editorial block; existing lens/board, screening and project gallery preserved; updated commercial cards; client proof section hidden until legitimate logos/testimonials; contact form no longer mailto; toolkit footer link only.
- js/lens.js: fallback from proxy to existing master on hard error, longer/non-destructive timeout, trailer button usable even if preview is unavailable.
- js/site.js: link-based reel with modal enhancement, direct-video fallback, low-key PRIME independent-project credit, existing lazy-loaded cards preserved.
- js/contact-config.js: set formEndpoint to real activated Formspree HTTPS /f/... endpoint, and bookingUrl to verified Cal.com booking event. Until then, existing WhatsApp route opens a prefilled brief or requests a call; visitor must send manually. No false submission or confirmed booking. The headline CTA links to contact until booking configured. Test email delivery to hello@pannagasimha.shop with real provider and verify appointment booking/cancellation before release.

## Preflight
1. Verify 45s actual showreel duration, playback on mobile Safari and desktop Chromium, poster loads, MP4 range responses and direct links. Test reduced-motion, slow network, keyboard and dialog close/focus. Test original lens timeline and storyboard through the full sequence. No asset changes required for review; existing JPEGs retain lazy loading. Hero uses a single poster and doesn't load MP4 until click.
2. Confirm real Formspree and Cal.com URLs; send a test brief and verify receipt; book/cancel a test slot. No provider configured in inspected project; not claimed working. WhatsApp handoff is the functional fallback but not a direct web submission or instant calendar booking.
3. Confirm requested PayPal/Skydo/ACH/UPI/NEFT readiness before publishing exact payment copy; no fabricated proof. Verify independent project credits and permission to publish. No new public testimonial/logo until approved.
4. Review responsive widths 360/390/768/1440; confirm no horizontal overflow and original storyboard/gallery assets intact; run Lighthouse. Verify email on every deployed route, including external assets; no old email, mailto draft or toolkit promo in this replacement HTML.

Static assertions passed for requested copy, four prices, original lens/board markup, lazy gallery, direct reel fallback and hidden proof slot. Runtime/browser/end-to-end tests not executed. Production unchanged.
