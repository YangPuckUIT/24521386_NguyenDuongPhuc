# Homework 2 - Test Results

## 1. Automated Testing

| Test Suite               |  Tests |
| ------------------------ | -----: |
| Tool Schemas             |     12 |
| Query Evidence Telemetry |      7 |
| Compare Ban Timeline     |     10 |
| Draft Community Appeal   |     12 |
| WebMCP Registry          |     10 |
| Agent Security           |     19 |
| **Total**                | **70** |

- Expected passed: 70
- Expected failed: 0

## 2. Engineering Quality

| Check              | Result               |
| ------------------ | -------------------- |
| ESLint             | Pending confirmation |
| Production build   | Passed               |
| Production preview | Passed               |

## 3. Browser Compatibility

| Browser         | WebMCP      | Human Interface      |
| --------------- | ----------- | -------------------- |
| Google Chrome   | Supported   | Passed               |
| Mozilla Firefox | Unsupported | Pending verification |

The application provides a human-only fallback when
the browser does not support the WebMCP API.

## 4. Lighthouse Results

| Category       | Desktop | Mobile |
| -------------- | ------: | -----: |
| Performance    |      79 |    TBD |
| Accessibility  |     100 |    TBD |
| Best Practices |     100 |    TBD |
| SEO            |      54 |    TBD |

### Acceptance Criteria

- Required Accessibility score: >= 95.
- Desktop Accessibility: 100.
- Desktop Accessibility requirement: PASSED.
- Mobile Accessibility: Pending verification.

Performance and SEO have no mandatory score threshold
in the Lab 5 evaluation rubric.

The strict crawler policy is retained to comply with
the agent discovery and governance requirements.

## 5. Security Verification

| Test Case               | Expected Result     |
| ----------------------- | ------------------- |
| Invalid tool arguments  | Rejected            |
| Fabricated telemetry    | Rejected            |
| Prompt injection        | Blocked             |
| Unsupported commands    | Rejected            |
| Consent rejection       | No state mutation   |
| Consent approval        | Appeal draft staged |
| Missing consent client  | Rejected            |
| Excessive tool requests | Rate limited        |

## 6. Agent Discovery

| Resource    | Expected Status |
| ----------- | --------------- |
| /llms.txt   | HTTP 200        |
| /robots.txt | HTTP 200        |

Both files are included in the production build.

## 7. Known Limitations

- Official ban records are currently unavailable.
- Demo evidence is not independently verified.
- FPS classification uses stored telemetry values.
- Rate limiting is client-side and per tool instance.
- Appeal drafts are stored in memory.
- Chat copilot uses deterministic command routing.
- WebMCP availability depends on browser support.
- External AI agent execution requires separate verification.
- robots.txt is advisory, not an access-control mechanism.

## 8. Conclusion

The desktop application achieves an Accessibility score
of 100, exceeding the minimum Lab 5 requirement of 95.

Further Performance and SEO optimization is not required
by the specified evaluation rubric.

Final acceptance depends on completing the remaining
automated, mobile, and browser compatibility checks.
