# Lab 6 – Career Readiness and Technical Defense

**Student:** Nguyen Duong Phuc  
**Student ID:** 24521386

## 1. Career Readiness Skills

| Skill                                | Project Implementation                                                              |
| ------------------------------------ | ----------------------------------------------------------------------------------- |
| Strict Typing and Runtime Validation | TypeScript Strict Mode and Zod schemas                                              |
| Modern Component Architecture        | React 19, Vite, reusable components and custom hooks                                |
| Backend Architecture and Security    | Express 5, Mongoose 8, Firebase Bearer authentication and signed Cloudinary uploads |
| Automated CI/CD                      | Vitest, Playwright and GitHub Actions                                               |
| AI Verification Discipline           | Bounded ToolLoopAgent, human approval and AI failure auditing                       |
| MCP Tooling and Accessibility        | Custom MCP audit tools, semantic HTML, Playwright MCP and Chrome DevTools MCP       |

## 2. Architectural Defense

### Why use direct media uploads instead of GridFS?

Direct uploads allow the browser to send media directly to Cloudinary without transferring large binary files through the Express server. MongoDB stores post metadata and media URLs instead of binary files.

### How are media uploads secured?

The backend verifies Firebase ID tokens before generating upload signatures. It validates the requested MIME type and file size, restricts allowed image formats, and verifies uploaded asset metadata before creating a post.

### How are duplicate posts prevented?

The frontend uses functional state updates and compares stable post IDs. Existing posts are updated instead of being inserted again when duplicate Pusher events arrive.

### How are memory leaks prevented?

Firebase authentication listeners and Pusher subscriptions are cleaned up when their React components unmount.

## 3. AI Agent Safety

The QA agent uses a maximum step count of 15 to prevent uncontrolled execution.

The custom MCP server exposes two audit tools:

- `check_env_leaks`
- `audit_wcag_buttons`

Proposed patches require explicit human approval. Approved proposals are saved for manual review instead of automatically modifying application source code.

MCP tool results use structured content, while server diagnostic messages are written to stderr.

## 4. Automated Verification

The project uses the following quality gates:

- TypeScript type checking.
- ESLint static analysis.
- Vitest unit testing.
- Playwright browser testing.
- Production build verification.
- GitHub Actions automated CI.

AI-generated code is reviewed and tested before being committed.

## 5. Known Limitations

- Automated tests use mocked services for selected application flows.
- Static accessibility scanners do not guarantee full WCAG compliance.
- The QA agent requires manual review of proposed patches.
- Production observability with Sentry and OpenTelemetry is not implemented in this exercise.
- PostgreSQL, Auth.js and advanced production monitoring remain future learning objectives.

## 6. Conclusion

This project demonstrates modern full-stack development, secure media architecture, real-time synchronization, AI-assisted auditing and automated software verification.

The main engineering principle is to use AI for assistance while maintaining human responsibility for architecture, security and correctness.
