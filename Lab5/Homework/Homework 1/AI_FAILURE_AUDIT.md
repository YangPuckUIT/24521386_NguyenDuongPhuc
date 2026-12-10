## CORS Configuration for Production Preview

- Source: AI-generated backend configuration.
- Failure: Requests from localhost:4173 were blocked
  by the browser's CORS policy.
- Root cause: The backend only allowed localhost:5173.
- Resolution: Configure an explicit comma-separated
  origin allowlist and parse it into an array.
- Verification: Restart the backend and verify API
  access from both development and preview origins.

## Remote Video Playback Failure

- Source: AI-generated demo video URLs.
- Failure: The frontend displayed "Video unavailable".
- Root cause: Remote video resources could not be
  loaded. The exact network cause was not established.
- Resolution: Replace remote URLs with local MP4 assets
  stored in frontend/public/videos.
- Verification: Check video playback using local assets.

## Unused Initial Assignment

- Source: AI-generated reelApi.js.
- Failure: ESLint no-useless-assignment.
- Root cause: totalPages was initialized before being
  overwritten inside a do-while loop.
- Resolution: Replace `let totalPages = 1` with
  `let totalPages`.
- Verification: Run ESLint again.
