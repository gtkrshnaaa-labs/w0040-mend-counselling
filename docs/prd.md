# Product Requirements Document: Mend Counselling

- Repository: `w0040-mend-counselling`
- Sector: Mental health and counselling
- Concept: Counselling clinic with therapist matching, service and fee guide, booking form, and resources
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Calm modern clinic with warm oatmeal, white, moss green, soft clay, Cormorant Garamond, and Figtree

## 1. Product Summary
Mend Counselling is a design stock therapy clinic site. It presents four therapists with an interactive matching quiz, four session types with fees and an FAQ, a booking form with live summary and saved confirmation, and three client resources.

## 2. Goals
- Help visitors find a suitable therapist through a gentle focus-area and format match quiz.
- Explain session types, fees, sliding-scale places, and practical questions clearly.
- Let visitors request a session or free intro call with a live summary, validation, and saved confirmation.
- Deliver a calm, human clinic identity that lowers the barrier to asking for help.

## 3. Non-Goals
- No user accounts, payment processing, or backend service in v1.
- No third-party booking, CRM, or analytics integrations.

## 4. Target Audience
Adults and young people considering counselling for anxiety, burnout, relationships, grief, or a life transition, plus anyone booking on behalf of a family member.

## 5. Brand and Visual Direction
A quietly professional clinic system with soft-radius photography frames, hairline panels, gentle ambient shadows, 8px controls, and restrained serif headlines. Calm editorial spacing replaces the blob shapes, floating pills, and oversized rounded cards. This repository ships a bespoke `src/styles/site.css` with no shared template stylesheet.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with organic hero, reassurance strip, what we help with, first steps, therapist preview, quote band, resources teaser, and CTA |
| `pages/therapists.html` | Match quiz, live recommendation, and four therapist profiles |
| `pages/services.html` | Four session types, fees, sliding-scale note, and FAQ accordion |
| `pages/book.html` | Booking form with live summary and saved confirmation |
| `pages/resources.html` | Resources index with three articles |
| `pages/resources/<slug>.html` | Three resource articles with prose, pull quote, and related card |

## 7. Key Interactions
- Therapist matching quiz with focus area and format options, live best-match recommendation, highlighted profile, and book link.
- Four therapist profiles with focus areas, formats, availability, and approach notes.
- Booking form with therapist, session type, format, date, time, live summary, fee display, validation, and localStorage persistence.
- URL therapist preset support from match results and profiles into the booking form.
- Services page with four session cards, fee notes, and a three-question FAQ accordion.
- Three client resources with pull quotes and related links, plus six Three.js calm still-life renders.

## 8. Technical Constraints
- Static HTML, bespoke CSS, and classic deferred JavaScript.
- Works from `file://` and from an unprivileged nginx container with dynamic 50% host resource caps.
- Pinned dependencies: `@axe-core/playwright` 4.14.1, `@playwright/test` 1.65.2, `three` 0.187.0.
- Local state is stored in localStorage with a site-specific key prefix.

## 9. Accessibility and Performance
- Semantic landmarks, skip link, visible focus rings, keyboard-operable controls, live status regions, and zero automated axe violations.
- Bespoke Three.js scene renders are screenshotted through headless Chromium and optimized to 720px PNG assets.

## 10. Implementation Status
All routes, interaction models, Three.js visuals, automated tests, and sealed verification evidence are implemented in v1. Verification package: `tests/verifications/tasks/task-002-mend-counselling/VERIFICATION.md`.
