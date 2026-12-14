# AGENTS.md

## Project Scope

Lab 6 Exercises implements a social evidence platform
with secure media uploads, real-time updates, and AI-assisted QA.

Project directory: Lab6/Exercises

## Technology Stack

- Frontend: React 19, TypeScript, Vite, Zod
- Backend: Express 5, Mongoose 8, MongoDB
- Authentication: Firebase Authentication
- Media Storage: Cloudinary signed uploads
- Real-time: Pusher
- AI Agent: AI SDK, Gemini, ToolLoopAgent
- QA: MCP, Playwright, Chrome DevTools

## Development Commands

Frontend:

- npm install
- npm run dev
- npm run typecheck
- npm run lint
- npm run build

Backend:

- npm install
- npm run dev
- npm run typecheck
- npm run build

MCP Server:

- npm install
- npm run typecheck
- npm run build
- npm run agent

Run commands inside their respective package directories.

## Coding Rules

- Enable TypeScript strict mode.
- Use React 19 createRoot.
- Validate external data with Zod.
- Use semantic HTML and accessible form labels.
- Use stable database IDs as React keys.
- Use native FormData for media uploads.
- Clean up Firebase and Pusher subscriptions.
- Store media metadata in MongoDB, not binary files.

## Security Rules

- Never commit .env files or private credentials.
- Keep Firebase Admin credentials on the backend.
- Validate Firebase Bearer tokens on protected routes.
- Validate media type, size, and ownership.
- Never expose Cloudinary or Pusher secrets.
- Never disable authentication to bypass errors.

## AI Agent Rules

- Limit autonomous QA loops to 15 steps.
- Require explicit human approval for file-writing actions.
- Never apply unapproved patches.
- Keep MCP stdio logs on stderr.
- Report actual audit findings only.
- Never fabricate test results or performance metrics.
- Do not modify unrelated exercises or homework.

## Verification Gates

Before merging changes:

1. TypeScript type checking must pass.
2. ESLint must pass.
3. Vitest unit tests must pass.
4. Playwright E2E tests must pass.
5. Security and accessibility audits must be reviewed.

## Git and Pull Requests

- Use descriptive, atomic commits.
- Keep changes within the assigned task.
- Update TASK_DECOMPOSITION.md after verification.
- Review generated code before merging.
- Document AI failures in AI_FAILURE_AUDIT.md.
