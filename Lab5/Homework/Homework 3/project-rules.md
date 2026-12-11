# Project Rules

## Architecture

- Use React 19 and pure useReducer.
- Separate state and dispatch contexts.
- Avoid redundant useEffect hooks.
- Use stable MongoDB \_id keys.

## Backend

- Use Express 5 and Mongoose 8.
- Use modern async/await syntax.
- Scope messages and broadcasts by roomId.
- Handle Change Stream errors and cleanup.

## Real-Time

- Maintain exactly one active WebSocket per client.
- Never include messages in effect dependencies.
- Unbind, unsubscribe and disconnect on cleanup.

## Security

- Verify Firebase ID tokens on protected endpoints.
- Reject unauthorized requests with HTTP 401.
- Derive sender identity from verified tokens.
- Never commit private keys or environment secrets.
- Validate all incoming message content.

## Accessibility

- Use semantic HTML and accessible controls.
- Minimum touch target: 44x44px.
- Minimum text contrast: 4.5:1.
- Lighthouse Accessibility score: at least 95.
- Use CSS container queries at 600px.

## AI Governance

- Track implementation in TASK_DECOMPOSITION.md.
- Document actual AI failures in AI_FAILURE_AUDIT.md.
- Record verified results in TEST_RESULTS.md.
- Use atomic Git commits.
