# AI Failure Audit

## Project Information

- Student: Nguyen Duong Phuc
- Student ID: 24521386
- Project: Lab 6 Exercises
- Date: 2026-12-14

## Failure 01 - Unavailable Gemini Model

### 1. Prompt Context

Implement a bounded ToolLoopAgent using Gemini
for automated security and accessibility audits.

### 2. Faulty AI Output

```typescript
model: google(process.env.GEMINI_MODEL || "gemini-2.5-flash");
```

The generated configuration selected a model that
was no longer available to new API users.

### 3. Root Cause

The AI relied on outdated model availability
without verifying the provider's current API support.

### 4. Verified Manual Fix

Updated the environment configuration and model fallback:

```typescript
model: google(process.env.GEMINI_MODEL || "gemini-3.5-flash-lite");
```

Verification:

- Gemini API connection succeeded.
- Secret and accessibility tools were executed.
- Final QA report was generated successfully.

Remediation commit: 11253f2 feat(lab6): implement bounded QA agent with human approval

---

## Failure 02 - Missing Retry Configuration

### 1. Prompt Context

Configure a bounded QA agent with safe execution limits.

### 2. Faulty AI Output

```typescript
stopWhen: stepCountIs(15),
maxRetries: 0,
```

The agent terminated when Gemini returned HTTP 503.

### 3. Root Cause

The generated configuration disabled retries.
It did not account for temporary provider unavailability.

The HTTP 503 itself was an external service failure,
not a code-generation hallucination.

### 4. Verified Manual Fix

```typescript
stopWhen: stepCountIs(15),
maxRetries: 3,
```

Verification:

- QA report completed in 2 steps.
- Secret audit reported 0 violations.
- Accessibility audit reported 0 violations.
- Human rejection test completed in 3 steps.
- No proposed patch file was created after rejection.

Remediation commit: feat(lab6): implement bounded QA agent with human approval

---

## Failure 03 - Playwright Browser Configuration

### 1. Prompt Context

Configure Playwright MCP in VS Code to inspect
the local social evidence feed.

### 2. Faulty AI Output

```json
"args": [
  "-y",
  "@playwright/mcp",
  "--headless",
  "--isolated"
]
```

Playwright MCP could not locate a Chrome executable.

### 3. Root Cause

The generated configuration assumed that Chrome
was installed in a standard location.

Chromium was available through Playwright,
but the browser selection was not explicit.

### 4. Verified Manual Fix

```json
"args": [
  "-y",
  "@playwright/mcp",
  "--browser",
  "chromium",
  "--headless",
  "--isolated"
]
```

Verification:

- Browser navigation succeeded.
- Accessibility snapshot was captured.
- Accessible names and form labels were inspected.
- Heading hierarchy and semantic landmarks were verified.

Remediation commit: feat(lab6): integrate Playwright and Chrome DevTools MCP auditing

---

## Failure 04 - Chrome DevTools Executable Detection

### 1. Prompt Context

Configure Chrome DevTools MCP to inspect console,
network activity, CORS and runtime performance.

### 2. Faulty AI Output

```json
"args": [
  "-y",
  "chrome-devtools-mcp",
  "--headless",
  "--isolated"
]
```

Chrome DevTools MCP failed before navigation because
it could not locate a Google Chrome executable.

### 3. Root Cause

The generated configuration assumed that Chrome
was installed in a standard Windows directory.

It did not account for the locally installed
Playwright Chromium executable.

### 4. Verified Manual Fix

Located the installed Chromium executable using
PowerShell and configured the MCP server with
the --executablePath argument.

Verification:

- Browser navigation succeeded.
- JavaScript errors: 0.
- Network requests recorded: 44.
- Backend API: HTTP 200 and 304.
- CORS origin: http://localhost:5173.
- LCP: 897 ms.
- CLS: 0.00.
- INP: Not available.

Remaining observations:

- Pusher WebSocket connection warning.
- Lazy-loaded image without explicit dimensions.

Related task commit: feat(lab6): integrate Playwright and Chrome DevTools MCP auditing

The executable path is machine-specific and is
configured locally rather than committed.

---

## Lessons Learned

- Verify AI-generated model names and SDK APIs.
- Do not assume local browser installation paths.
- Handle temporary external service failures.
- Require human approval for file-writing actions.
- Validate AI-generated code with actual runtime tests.
- Never fabricate audit results or performance metrics.
- Static accessibility checks do not prove full WCAG compliance.
