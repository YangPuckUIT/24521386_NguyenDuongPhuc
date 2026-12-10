# Task Decomposition

## Project Information

- Project: Telemetry Reels Platform
- Lab: Lab 5 - Homework 1
- Student: Nguyen Duong Phuc
- Student ID: 24521386

## Objective

Build a full-stack evidence reels platform with telemetry
visualization, derived filtering, accessible video controls,
and idempotent atomic endorsements.

## Task 01 - Project Initialization

- [x] Initialize React 19 frontend with Vite.
- [x] Initialize Express 5 backend.
- [x] Install required dependencies.
- [x] Configure .gitignore.
- [x] Create project documentation.

Acceptance criteria:

- Frontend and backend dependencies are installed.
- No environment secrets are committed.
- Required documentation files exist.

## Task 02 - Backend Configuration

- [x] Configure Express 5 application.
- [x] Configure MongoDB connection.
- [x] Add environment variable validation.
- [x] Implement health check endpoint.
- [x] Add centralized error handling.

Acceptance criteria:

- Server starts successfully.
- MongoDB connection is established.
- Health endpoint returns HTTP 200.

## Task 03 - Database Models

- [x] Create EvidenceReel model.
- [x] Define telemetry fields.
- [x] Create AppealSignature model.
- [x] Add compound unique index for reelId and voterHash.
- [x] Create demonstration seed data.

Acceptance criteria:

- Telemetry fields use validated numeric types.
- Duplicate signatures are rejected by MongoDB.

## Task 04 - Evidence Reels API

- [x] Implement GET /api/v2/reels.
- [x] Implement GET /api/v2/reels/:id.
- [x] Implement GET /api/v2/reels/:id/telemetry.
- [x] Handle invalid IDs and missing records.

Acceptance criteria:

- API returns valid evidence reel data.
- Missing records return HTTP 404.

## Task 05 - Atomic Endorsements

- [x] Implement voter identity hashing.
- [x] Implement signature creation.
- [x] Implement atomic $inc counter.
- [x] Implement transaction-based consistency.
- [x] Return HTTP 409 for duplicate signatures.

Acceptance criteria:

- A voter cannot endorse the same reel twice.
- Concurrent requests do not cause lost updates.
- Failed operations do not leave inconsistent counters.

## Task 06 - React State Architecture

- [x] Implement pure appReducer.
- [x] Create AppStateContext.
- [x] Create AppDispatchContext.
- [x] Implement derived filtering.
- [x] Use stable MongoDB \_id keys.

Acceptance criteria:

- Reducer contains no side effects.
- No redundant useEffect for derived state.

## Task 07 - Vertical Reels Feed

- [ ] Implement ReelsFeed component.
- [ ] Implement ReelCard component.
- [ ] Configure 100dvh and CSS scroll-snap.
- [ ] Implement IntersectionObserver autoplay.
- [ ] Implement observer cleanup.

Acceptance criteria:

- Visible videos play automatically when permitted.
- Offscreen videos pause.
- Observers are disconnected on unmount.

## Task 08 - Telemetry HUD

- [ ] Display FPS.
- [ ] Display verticalRecoilDeg.
- [ ] Display syncOffsetMs.
- [ ] Implement telemetry status indicators.
- [ ] Implement CSS marquee.
- [ ] Support prefers-reduced-motion.

Acceptance criteria:

- Telemetry metrics are displayed correctly.
- Motion can be reduced according to user preferences.

## Task 09 - Frontend and Backend Integration

- [ ] Implement API service.
- [ ] Add AbortController cleanup.
- [ ] Add player filtering.
- [ ] Add tournament stage filtering.
- [ ] Connect endorsement controls.
- [ ] Handle loading and error states.

Acceptance criteria:

- Frontend retrieves real API data.
- Filters use derived state.
- Duplicate endorsements display appropriate feedback.

## Task 10 - Responsive Design and Accessibility

- [ ] Implement responsive layouts.
- [ ] Add semantic buttons and accessible labels.
- [ ] Add aria-pressed attributes.
- [ ] Ensure minimum 44x44px touch targets.
- [ ] Verify text contrast.
- [ ] Run Lighthouse accessibility audit.

Acceptance criteria:

- Interface works on desktop and mobile.
- Lighthouse accessibility score reaches at least 95.

## Task 11 - Testing and Verification

- [ ] Test health endpoint.
- [ ] Test evidence reels endpoints.
- [ ] Test successful endorsements.
- [ ] Test duplicate endorsements.
- [ ] Test concurrent requests.
- [ ] Verify autoplay and observer cleanup.

Acceptance criteria:

- Automated tests pass.
- Atomic counter remains consistent.

## Task 12 - Documentation and Delivery

- [ ] Complete README.md.
- [ ] Complete AI_FAILURE_AUDIT.md.
- [ ] Verify environment variable documentation.
- [ ] Document code contracts.
- [ ] Prepare working demonstration.
- [ ] Review final Git commit history.

Acceptance criteria:

- Repository contains complete setup instructions.
- Homework 1 requirements are verified.
- No private credentials exist in Git history.
