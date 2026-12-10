# AI Failure Audit - Homework 2

## Purpose

Document implementation failures, identify root causes,
and record corrective engineering actions.

## Failure Summary

| ID  | Issue                                  | Classification             |
| --- | -------------------------------------- | -------------------------- |
| F01 | Node.js test directory command failed  | AI-generated command error |
| F02 | API returned HTTP 502                  | Runtime integration issue  |
| F03 | WebMCP unavailable in selected browser | Browser compatibility      |
| F04 | ESLint no-control-regex violation      | AI-generated code defect   |
| F05 | React set-state-in-effect violation    | AI-generated code defect   |
| F06 | Duplicate Vite development process     | Runtime environment issue  |

## F01 - Incorrect Test Runner Command

### Problem

The suggested command failed with MODULE_NOT_FOUND.

```bash
node --test tests
```

### Root Cause

The command did not resolve the test directory correctly
in the current Node.js environment.

### Correction

```bash
node --test tests/*.test.js
```

### Lesson

Verify test runner commands against the actual
development environment.

## F02 - Backend Integration Failure

### Problem

The frontend returned HTTP 502 while requesting evidence.

### Root Cause

The Homework 1 backend was not running when the Vite
proxy attempted to forward API requests.

### Correction

Start the Homework 1 backend before using Homework 2.

### Lesson

Verify service dependencies before diagnosing
frontend implementation defects.

## F03 - WebMCP Browser Compatibility

### Problem

navigator.modelContext was unavailable in the tested
browser environment.

### Root Cause

WebMCP support depends on the browser version,
implementation, and enabled experimental features.

### Correction

Use a compatible Chrome environment and retain
feature detection with a human-only fallback.

```javascript
"modelContext" in navigator;
```

### Lesson

Experimental browser APIs must not be assumed
to exist in every browser.

## F04 - Control Character Regex

### Problem

ESLint reported:

```text
no-control-regex
Unexpected control character(s) in regular expression
```

### Original Implementation

```javascript
.replace(/[\u0000-\u001F\u007F-\u009F]/g, " ")
```

### Root Cause

The generated sanitization regex intentionally matched
control characters but violated the configured ESLint rule.

### Correction

```javascript
.replace(/[\s\S]/g, (character) => {
  const code = character.charCodeAt(0);

  if (code <= 31 || (code >= 127 && code <= 159)) {
    return " ";
  }

  return character;
})
```

### Lesson

Security-related code must satisfy both functional
requirements and static analysis rules.

## F05 - Synchronous State Update in Effect

### Problem

ESLint reported:

```text
react-hooks/set-state-in-effect
```

### Root Cause

The generated useWebMCP hook called setStatus()
synchronously inside useEffect.

### Correction

Move registration and status updates into a microtask,
guard against cancellation, and preserve registry cleanup.

```javascript
useEffect(() => {
  let registry;
  let cancelled = false;

  queueMicrotask(() => {
    if (cancelled) return;

    try {
      registry = registerWebMCPTools();

      setStatus({
        supported: registry.supported,
        registered: registry.registered,
        error: "",
      });
    } catch (error) {
      setStatus({
        supported: isWebMCPSupported(),
        registered: [],
        error: error.message,
      });
    }
  });

  return () => {
    cancelled = true;
    registry?.cleanup();
  };
}, []);
```

### Lesson

Generated React hooks must be checked against
current lifecycle and linting requirements.

## F06 - Duplicate Vite Process

### Problem

Vite refused to start another development server
because the project already had an active process
on port 5174.

### Root Cause

A previous development server was still running.

### Correction

Reuse the existing server or terminate the previous
process before restarting Vite.

### Lesson

Check active processes and port availability before
changing application configuration.

## Verification

The corrective implementations must be verified through:

- Automated tests.
- ESLint.
- Production build.
- Browser compatibility checks.
- Manual consent and security verification.

Actual results are recorded in docs/TEST_RESULTS.md.

## Conclusion

AI-generated code requires engineering verification
before acceptance.

Implementation defects and environment failures are
documented separately to avoid incorrect attribution.
