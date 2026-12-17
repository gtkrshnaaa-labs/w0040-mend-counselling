# Design Audit and Credibility Refinement: w0040-mend-counselling

## 1. Scope

This audit reviews the shipped visual system for the Counselling clinic site against real-world sector expectations. The 3D renders are treated as placeholder illustrations that clients will replace with real photography, so every image slot must remain neutral, photo-ready, and independent of decorative frame styling.

## 2. Credibility Findings

- Organic blob backdrops, floating pills, oversized 26px rounded cards, and pill buttons made a clinical service feel like a wellness startup template.
- Decorative monogram blobs and rotated-free but playful surfaces diluted the calm, professional tone expected by people seeking therapy.
- Image frames and panels lacked consistent neutral surfaces for future therapist and interior photography.

## 3. Revised Art Direction

Calm modern clinic: warm oatmeal, white, moss green, soft clay, Cormorant Garamond, Figtree, soft-radius photo frames, hairline panels, 8px controls and quiet contrast.

## 4. Changes Applied

- Removed blob shapes and floating pills; rebuilt hero around a calm rounded photo frame with restrained serif headline.
- Rebuilt help, path, therapist, quote, resource, match, booking, fee, FAQ, and article components with hairline borders, soft shadows, and clear hierarchy.
- Replaced organic monogram blobs with simple rounded tiles and standardised page headers, buttons, and form controls for a trustworthy clinical feel.

## 5. Photo-Ready Image Contract

All hero, card, journal, and detail image containers use restrained neutral gradients, consistent border radii, and `object-fit: contain` presentation. Replacing a Three.js PNG with real photography only requires updating the image file and, where appropriate, switching the object-fit treatment to `cover`.

## 6. Verification

- Playwright functional, accessibility, and responsive suite passes 10/10.
- Evidence package recaptured at revision 2 with fresh screenshots across desktop and mobile states.
