# Homework 2 — Agentic WebMCP Evidence & Chat Copilot

## Objective

Build a dual-interface web application serving human users and browser AI agents using WebMCP, with strict input validation, explicit human consent, and secure tool lifecycle management.

## Task Decomposition

| ID  | Task                     | Acceptance Criteria                                                              | Status  |
| --- | ------------------------ | -------------------------------------------------------------------------------- | ------- |
| T01 | Task decomposition       | Document implementation plan and acceptance criteria                             | Done    |
| T02 | Project initialization   | Initialize React project and configure dependencies                              | Pending |
| T03 | Evidence API integration | Retrieve evidence reels and telemetry data                                       | Pending |
| T04 | Input validation         | Strict JSON Schema and Zod validation                                            | Pending |
| T05 | queryEvidenceTelemetry   | Read-only FPS, recoil and desync inspection                                      | Pending |
| T06 | compareBanTimeline       | Read-only ban timeline comparison with 100 req/min limit                         | Pending |
| T07 | draftCommunityAppeal     | Explicit user consent before staging appeal payload                              | Pending |
| T08 | WebMCP lifecycle         | Register tools in useEffect, unregister on unmount, unsupported browser fallback | Pending |
| T09 | Human interface          | Evidence dashboard and community appeal copilot                                  | Pending |
| T10 | Agent security           | Input sanitization, prompt-injection boundaries and zero silent mutations        | Pending |
| T11 | Agent discovery          | Provide llms.txt and robots.txt                                                  | Pending |
| T12 | Verification             | Test validation, consent rejection, rate limits and lifecycle                    | Pending |
| T13 | Documentation            | README, project-rules.md, AI_FAILURE_AUDIT.md and code contracts                 | Pending |

## Mandatory WebMCP Tools

- queryEvidenceTelemetry — readOnlyHint: true
- compareBanTimeline — readOnlyHint: true
- draftCommunityAppeal — readOnlyHint: false

## Engineering Rules

- Every mutating agent tool requires explicit human consent.
- Validate all tool inputs before execution.
- Treat external chat messages as untrusted data.
- Never commit private credentials or API secrets.
- Guard unsupported WebMCP browsers.
- Clean up registered tools on component unmount.
- Commit each completed task independently.
- Maintain WCAG 2.2 AA accessibility.

## Final Deliverables

- Working dual-interface application.
- Three typed WebMCP tools.
- Human-in-the-loop consent mechanism.
- Agent discovery and crawler policies.
- Two-column code contract specification.
- Verification evidence and AI failure audit.
