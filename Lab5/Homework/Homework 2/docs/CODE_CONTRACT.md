# Homework 2 - Code Contract

Reference: Lab 5, Part 2, Slide 31.

## 1. Two-Column Implementation Contract

| Specification               | Implementation                                  |
| --------------------------- | ----------------------------------------------- |
| Dual-interface architecture | App.jsx, ChatCopilot.jsx, webmcpRegistry.js     |
| queryEvidenceTelemetry      | agent/tools/queryEvidenceTelemetry.js           |
| compareBanTimeline          | agent/tools/compareBanTimeline.js               |
| draftCommunityAppeal        | agent/tools/draftCommunityAppeal.js             |
| Strict JSON Schema          | agent/toolSchemas.js                            |
| Zod input validation        | validateToolInput()                             |
| Autonomous read execution   | readOnlyHint: true                              |
| Mutation restriction        | readOnlyHint: false                             |
| Human consent               | client.requestUserInteraction()                 |
| Zero silent mutations       | Approval check before store.stage()             |
| Evidence validation         | Compare submitted values with backend telemetry |
| WebMCP registration         | navigator.modelContext.registerTool()           |
| Lifecycle cleanup           | navigator.modelContext.unregisterTool()         |
| Browser fallback            | isWebMCPSupported()                             |
| React lifecycle             | hooks/useWebMCP.js                              |
| Rate limiting               | agent/rateLimiter.js                            |
| Input sanitization          | agent/security.js                               |
| Prompt injection defense    | Strict command allowlist                        |
| Agent discovery             | public/llms.txt                                 |
| Crawler permissions         | public/robots.txt                               |
| Automated verification      | frontend/tests/                                 |
| Accessibility verification  | docs/TEST_RESULTS.md                            |

Source paths are relative to frontend/src unless
otherwise specified.

## 2. REST API Contract

| Endpoint                        | Responsibility               |
| ------------------------------- | ---------------------------- |
| GET /api/v2/reels               | Fetch paginated evidence     |
| GET /api/v2/reels/:id           | Fetch evidence metadata      |
| GET /api/v2/reels/:id/telemetry | Fetch telemetry measurements |

The REST API is provided by Homework 1.

## 3. WebMCP Input Contract

### queryEvidenceTelemetry

```json
{
  "reelId": "507f1f77bcf86cd799439011"
}
```

### compareBanTimeline

```json
{
  "reelId": "507f1f77bcf86cd799439011"
}
```

### draftCommunityAppeal

```json
{
  "reelId": "507f1f77bcf86cd799439011",
  "verifiedData": {
    "fps": 60,
    "verticalRecoilDeg": 14.2,
    "syncOffsetMs": 0,
    "summary": "Request an independent review."
  }
}
```

These values are illustrative input examples,
not independently verified evidence.

All input objects reject unknown properties.

## 4. Execution Invariants

| Invariant                                        | Enforcement                 |
| ------------------------------------------------ | --------------------------- |
| Invalid input cannot execute tools               | Strict Zod validation       |
| Unknown commands cannot invoke tools             | Command allowlist           |
| Read tools cannot stage appeal drafts            | Separate read-only handlers |
| Missing consent prevents mutation                | Consent client validation   |
| Rejected consent prevents mutation               | Explicit approval check     |
| Fabricated telemetry is rejected                 | Backend value comparison    |
| Excessive requests are rejected                  | Sliding-window rate limiter |
| Unsupported browsers remain usable               | Human interface fallback    |
| Tools are removed on unmount                     | Lifecycle cleanup           |
| Missing evidence cannot produce a false timeline | insufficient_data status    |

## 5. Mutation Lifecycle

1. Validate the tool input.
2. Verify that a consent client is available.
3. Retrieve telemetry from the backend.
4. Compare submitted values with backend evidence.
5. Prepare a neutral appeal draft.
6. Request explicit human interaction.
7. Reject the operation if consent is not granted.
8. Stage the draft only after approval.

No appeal is automatically published or submitted.

## 6. Implementation Limitations

- Official ban records are unavailable.
- Timeline comparison cannot produce a verified conclusion
  without reliable timestamps and sources.
- Rate limiting is client-side.
- Appeal drafts are not persisted to a database.
- The local chat interface does not use an external LLM.
- External agent execution requires a compatible browser
  and separate agent verification.
- robots.txt and llms.txt do not enforce access control.
