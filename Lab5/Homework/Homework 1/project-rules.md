# Project Rules

## Technology Stack

- React 19 and Vite.
- Express 5 and Node.js.
- MongoDB and Mongoose 8.
- Native CSS and Lucide React.

## Frontend Architecture

- Use pure reducers without side effects.
- Separate state and dispatch contexts.
- Compute derived state during rendering.
- Never use array indexes as React keys.
- Use AbortController for cancellable requests.
- Clean up IntersectionObserver on unmount.
- Handle rejected video playback promises.

## Backend Architecture

- Use async/await with Express 5.
- Do not use deprecated Mongoose callbacks.
- Validate incoming request data.
- Use atomic $inc for endorsement counters.
- Prevent duplicate signatures with a unique index.
- Maintain consistency between signatures and counters.
- Return appropriate HTTP status codes.

## Security

- Never commit environment secrets.
- Document variables in .env.example.
- Validate and sanitize untrusted input.
- Do not expose private server credentials.

## Accessibility

- Follow WCAG 2.2 AA requirements.
- Use semantic HTML elements.
- Provide accessible labels.
- Maintain minimum 44x44px touch targets.
- Support prefers-reduced-motion.

## Data Integrity

- Clearly distinguish demonstration data from verified evidence.
- Do not fabricate official tournament records.
- Document the source of real telemetry data.

## Git Workflow

- Use atomic commits.
- Follow Conventional Commits.
- Test each completed feature before committing.
- Update TASK_DECOMPOSITION.md after completing tasks.
- Avoid unrelated changes in the same commit.

## AI Governance

- Review all AI-generated code.
- Verify dependencies and API compatibility.
- Record actual AI-generated failures in AI_FAILURE_AUDIT.md.
- Document root causes and verified corrections.
