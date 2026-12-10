# Homework 2 - Agentic WebMCP Evidence & Chat Copilot

## Objective

Build a dual-interface web application for human users and browser AI agents using WebMCP, strict input validation, human-in-the-loop consent, and secure tool lifecycle management.

## Task 01 - Task Decomposition

- [x] Analyze Homework 2 requirements.
- [x] Define implementation tasks.
- [x] Define acceptance criteria.

Acceptance criteria:

- All Homework 2 requirements are covered.
- Each task can be implemented and committed independently.

## Task 02 - Project Initialization

- [x] Initialize React and Vite.
- [x] Install Zod and lucide-react.
- [x] Create project directory structure.
- [x] Configure environment variables.
- [x] Configure .gitignore.
- [x] Verify production build.

Acceptance criteria:

- React application runs successfully.
- Production build completes without errors.
- Environment secrets are excluded from Git.

## Task 03 - Evidence API Integration

- [x] Integrate Homework 1 evidence backend.
- [x] Retrieve evidence reels.
- [x] Implement telemetry retrieval.
- [x] Implement ban timeline data retrieval.
- [x] Handle loading and API errors.
- [x] Support AbortController cleanup.

Acceptance criteria:

- Evidence data is retrieved successfully.
- API errors are handled correctly.
- Homework 1 remains unchanged.

Limitation:

- Official ban logs and verified handcam timestamps are unavailable.
- Timeline comparison reports insufficient_data instead of fabricating evidence.

## Task 04 - Input Validation

- [x] Define strict JSON input schemas.
- [x] Implement Zod validation.
- [x] Validate reelId.
- [x] Validate verifiedData.
- [x] Reject unexpected properties.
- [x] Reject invalid input before execution.

Acceptance criteria:

- All WebMCP tool inputs are validated.
- Invalid payloads cannot trigger tool execution.

## Task 05 - Query Evidence Telemetry Tool

- [x] Implement queryEvidenceTelemetry.
- [x] Configure readOnlyHint: true.
- [x] Return FPS status and deviation.
- [x] Return verticalRecoilDeg.
- [x] Return syncOffsetMs.
- [x] Handle missing evidence records.
- [x] Validate inputs before API execution.
- [x] Return structured WebMCP results.
- [x] Implement 7 automated tests.

Acceptance criteria:

- The tool returns structured telemetry data.
- Tool execution does not mutate application state.
- Invalid inputs are rejected before API execution.
- All 7 tool tests pass.

## Task 06 - Compare Ban Timeline Tool

- [x] Implement compareBanTimeline.
- [x] Configure readOnlyHint: true.
- [x] Implement timestamp comparison logic.
- [x] Return structured timeline results.
- [x] Implement sliding-window rate limiter.
- [x] Limit tool execution to 100 requests per minute.
- [x] Reject invalid inputs before execution.
- [x] Handle missing and unverified evidence.
- [x] Implement 10 automated tests.

Acceptance criteria:

- Timeline results are returned in structured format.
- Missing evidence is explicitly reported.
- Request 101 within 60 seconds is rejected.
- Rate limit resets after the time window.
- All 10 automated tests pass.

Limitations:

- Official ban logs and verified handcam timestamps
  are unavailable in the Homework 1 dataset.
- Actual timestamp comparison requires verified records.
- Rate limiting is enforced at the client tool level.

## Task 07 - Draft Community Appeal Tool

- [x] Implement draftCommunityAppeal.
- [x] Configure readOnlyHint: false.
- [x] Validate input using strict Zod schemas.
- [x] Cross-check submitted telemetry with backend evidence.
- [x] Implement appeal draft state management.
- [x] Require client.requestUserInteraction.
- [x] Handle approved and rejected consent.
- [x] Prevent mutation when consent is unavailable.
- [x] Prevent consent bypass.
- [x] Exclude untrusted summaries from generated drafts.
- [x] Clearly disclose unverified evidence.
- [x] Implement 12 automated tests.

Acceptance criteria:

- Approved consent stages an appeal draft.
- Rejected consent does not modify application state.
- Missing consent prevents all state mutations.
- Forged telemetry is rejected.
- All 12 automated tests pass.

Limitations:

- Appeal drafts are stored in memory only.
- No appeal is automatically published or submitted.
- Native WebMCP integration is verified in Task 08.

## Task 08 - WebMCP Registry and Lifecycle

- [x] Create webmcpRegistry.js.
- [x] Register all three WebMCP tools.
- [x] Implement React useEffect registration.
- [x] Unregister tools on component unmount.
- [x] Guard navigator.modelContext availability.
- [x] Prevent duplicate registration.
- [x] Implement unsupported-browser fallback.
- [x] Roll back partial registration failures.
- [x] Implement 10 automated lifecycle tests.
- [x] Verify native WebMCP browser registration.

Acceptance criteria:

- All three tools are registered on supported browsers.
- Tools are unregistered during cleanup.
- Duplicate registration is prevented.
- Unsupported browsers retain the human interface.
- All 10 registry tests pass.

## Task 09 - Human Interface and Chat Copilot

- [x] Implement Evidence Library.
- [x] Implement derived player filtering.
- [x] Implement telemetry dashboard.
- [x] Implement ban timeline panel.
- [x] Implement WebMCP registration status.
- [x] Implement command-based chat copilot.
- [x] Connect all three tools to the human interface.
- [x] Implement human consent workflow.
- [x] Display approved appeal drafts.
- [x] Implement responsive dashboard layout.
- [x] Implement semantic accessibility controls.
- [x] Verify manual dashboard interactions.

Acceptance criteria:

- Human users can execute all three tools.
- Browser AI agents can access registered WebMCP tools.
- Rejected consent does not create an appeal draft.
- Approved consent creates a staged draft.
- Unsupported browsers retain human functionality.
- Unverified evidence is clearly identified.

Limitations:

- Local chat copilot uses deterministic commands.
- Native browser agents use the WebMCP interface.
- Official ban records remain unavailable.
- Appeal drafts are stored in memory.
- Lighthouse accessibility verification is pending.

## Task 10 - Agent Security and Prompt Injection Defense

- [x] Implement chat input sanitization.
- [x] Enforce maximum chat input length.
- [x] Implement strict command allowlist.
- [x] Reject unsupported and chained commands.
- [x] Prevent chat-based prompt injection execution.
- [x] Apply rate limiting to both read-only tools.
- [x] Reject forged consent fields.
- [x] Reject fabricated telemetry.
- [x] Verify fail-closed consent handling.
- [x] Implement 19 automated security tests.
- [x] Verify malicious chat input manually.

Acceptance criteria:

- Untrusted chat content cannot trigger arbitrary tools.
- Invalid tool arguments are rejected before execution.
- Read-only tools enforce client-side rate limits.
- Appeal staging requires explicit human approval.
- Fabricated telemetry cannot create an appeal draft.
- Malicious commands do not modify application state.

Limitations:

- Rate limiting is client-side and per tool instance.
- Chat copilot uses deterministic command routing.
- Native AI agent prompt-injection resistance depends
  on the external agent implementation.
- Appeal drafts are stored in memory.
- No external LLM or automatic appeal publishing is used.

## Task 11 - Agent Discovery and Crawler Policies

- [x] Create public/llms.txt.
- [x] Document project purpose and architecture.
- [x] Document available REST API endpoints.
- [x] Document all three WebMCP tools.
- [x] Document tool input contracts.
- [x] Document autonomous read permissions and rate limits.
- [x] Document human consent requirements.
- [x] Document prompt injection boundaries.
- [x] Create strict robots.txt crawler policy.
- [x] Verify root-level discovery URLs.
- [x] Verify production build includes both files.

Acceptance criteria:

- /llms.txt returns HTTP 200.
- /robots.txt returns HTTP 200.
- All three WebMCP tools are documented.
- Mutation restrictions are explicitly defined.
- Crawlers are denied by default.
- Both files are included in the production build.

Limitations:

- robots.txt is advisory, not an access-control mechanism.
- llms.txt provides discovery metadata, not runtime enforcement.
- Public hosting has not yet been verified.

## Task 12 - Testing and Verification

- [ ] Test read-only telemetry tool.
- [ ] Test timeline comparison tool.
- [ ] Test invalid input rejection.
- [ ] Test consent approval.
- [ ] Test consent rejection.
- [ ] Test missing consent capability.
- [ ] Test rate limiting.
- [ ] Test prompt-injection boundaries.
- [ ] Test tool registration and cleanup.
- [ ] Test unsupported browser fallback.
- [ ] Verify production build.
- [ ] Verify Lighthouse accessibility.

Acceptance criteria:

- All core functionality passes verification.
- Rejected consent produces zero mutations.
- WebMCP lifecycle has no leaked registrations.
- Lighthouse accessibility score is at least 95.

## Task 13 - Documentation and Final Deliverables

- [ ] Create README.md.
- [ ] Create project-rules.md.
- [ ] Create AI_FAILURE_AUDIT.md.
- [ ] Create two-column code contract specification.
- [ ] Document installation and execution.
- [ ] Document verification results.
- [ ] Prepare demonstration evidence.
- [ ] Verify Git commit history.
- [ ] Verify no committed secrets.

Acceptance criteria:

- Documentation covers all Homework 2 requirements.
- The application is ready for demonstration.
- Each completed task has an independent Git commit.
- No API secrets or private credentials are committed.
