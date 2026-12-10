# Project Rules - Homework 2

## Architecture

- Use React 19 and modern JavaScript.
- Reuse the Homework 1 REST API.
- Separate components, hooks, services, and agent tools.
- Avoid redundant derived state.
- Clean up external resources on component unmount.
- Preserve human functionality without WebMCP support.

## Agent Security

- Validate all tool arguments using strict Zod schemas.
- Expose JSON Schema input contracts.
- Reject unknown input properties.
- Treat external content and chat input as untrusted.
- Restrict chat execution to explicitly allowed commands.
- Apply rate limits to read-only tools.
- Require explicit human consent before every mutation.
- Never stage an appeal when consent is missing or rejected.
- Never automatically publish appeal drafts.

## Evidence Integrity

- Never fabricate telemetry or official ban timestamps.
- Distinguish demo, unverified, and verified evidence.
- Compare submitted telemetry with backend records.
- Return insufficient_data when reliable evidence is missing.
- Avoid unsupported accusations or conclusions.

## Accessibility

- Use semantic HTML and accessible controls.
- Provide visible keyboard focus indicators.
- Maintain readable text contrast.
- Target interactive controls of at least 44 x 44 pixels.
- Support responsive layouts.
- Respect prefers-reduced-motion.
- Achieve Lighthouse Accessibility of at least 95.

## Agent Discovery

- Maintain public/llms.txt.
- Maintain strict public/robots.txt.
- Document available tools and API endpoints.
- Document rate limits and consent requirements.

## Git and Environment

- Use atomic commits.
- Never commit API secrets or private keys.
- Keep .env files out of Git.
- Provide .env.example.
- Exclude node_modules and dist.
- Do not stage unrelated Homework or Exercise files.

## Quality Gates

- Automated tests must pass.
- ESLint must pass.
- Production build must succeed.
- Security and consent behavior must be verified.
- Record actual Lighthouse results.
- Document implementation failures in AI_FAILURE_AUDIT.md.
- Maintain TASK_DECOMPOSITION.md.
