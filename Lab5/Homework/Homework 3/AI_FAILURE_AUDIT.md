# AI Failure Audit - Homework 3

## 1. Missing Frontend Dependency

- Issue: Vite failed to resolve the lucide-react import.
- Cause: The required dependency was unavailable in the
  frontend environment.
- Impact: The application failed to render.
- Resolution: Installed lucide-react in the frontend directory.
- Verification: The frontend started successfully.

## 2. CORS Configuration During Production Preview

- Issue: API requests and Pusher authorization failed
  when accessing localhost:4173.
- Cause: The initial CORS configuration only allowed
  the Vite development origin at localhost:5173.
- Impact: Message history and real-time authorization
  were blocked.
- Resolution: Added localhost:4173 to CLIENT_ORIGIN
  and restarted the backend.
- Verification: API requests and chat functionality
  worked successfully.

## 3. Lighthouse Audit Failure

- Issue: Lighthouse reported NO_FCP and an IndexedDB warning.
- Impact: The initial audit could not produce valid scores.
- Resolution: Corrected the preview environment and
  repeated the audit.
- Verification: Accessibility reached 100, exceeding
  the required score of 95.

## Human Verification

AI-assisted implementation was manually reviewed and
tested before acceptance.

Verification included Google authentication, HTTP 401
responses, real-time messaging, room isolation,
WebSocket lifecycle, responsive layout, production
build, ESLint, and Lighthouse.

The missing dependency and Lighthouse failure were
environment or tooling issues, not confirmed AI-generated
logic defects.

## Remaining Limitations

MongoDB Change Stream recovery is implemented but
has not been independently fault-tested.

## 4. Incorrect Production API Endpoint

- Issue: The deployed frontend attempted to access
  localhost:5001 instead of the production backend.
- Impact: Message history and Pusher authorization failed.
- Resolution: Reconfigured VITE_API_URL on Vercel
  and redeployed the frontend.
- Verification: Production API requests worked
  successfully after redeployment.
- Lesson: Vite environment variables must be correctly
  configured before building the production application.
