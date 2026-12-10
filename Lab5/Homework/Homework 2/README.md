# Agentic WebMCP Evidence & Chat Copilot

Lab 5 - Homework 2

University of Information Technology, VNU-HCM  
Faculty of Software Engineering  
Student: Nguyen Duong Phuc  
Student ID: 24521386

## Overview

A dual-interface web application that allows human users
and browser AI agents to inspect evidence telemetry,
compare ban timelines, and prepare community appeal drafts.

The application reuses the REST API implemented in
Homework 1 and exposes three typed WebMCP tools with
strict input validation and human consent controls.

## Features

- Evidence library with derived player filtering.
- FPS, vertical recoil, and synchronization telemetry.
- Ban timeline comparison.
- Command-based chat copilot.
- Native WebMCP tool registration.
- Human consent before appeal staging.
- Strict JSON Schema and Zod validation.
- Prompt injection defense and input sanitization.
- Client-side rate limiting.
- Agent discovery through llms.txt.
- Strict crawler permissions through robots.txt.
- Responsive and accessible dashboard.
- Human-only fallback for unsupported browsers.

## Technology Stack

| Layer           | Technology                       |
| --------------- | -------------------------------- |
| Frontend        | React 19, Vite                   |
| Styling         | CSS                              |
| Validation      | Zod                              |
| Agent Interface | WebMCP                           |
| Backend         | Express 5 (Homework 1)           |
| Database        | MongoDB, Mongoose 8 (Homework 1) |
| Testing         | Node.js Test Runner              |
| Code Quality    | ESLint                           |
| Accessibility   | Chrome Lighthouse                |

## Architecture

```text
Human User              Browser AI Agent
    |                          |
Chat Copilot            navigator.modelContext
    |                          |
    +------- WebMCP Tools -----+
                  |
          Input Validation
                  |
         Security and Consent
                  |
          Evidence Services
                  |
          Homework 1 REST API
                  |
               MongoDB
```

## WebMCP Tools

| Tool                   | Read-only | Human Consent |
| ---------------------- | --------- | ------------- |
| queryEvidenceTelemetry | Yes       | No            |
| compareBanTimeline     | Yes       | No            |
| draftCommunityAppeal   | No        | Required      |

Read-only tools are limited to 100 requests per minute
per tool instance.

Mutation tools require explicit human approval before
staging an appeal draft.

## Installation

### Prerequisites

- Node.js
- npm
- MongoDB configured for Homework 1
- A browser supporting WebMCP for the agent interface

### 1. Start the Homework 1 Backend

From the Homework directory:

```bash
cd "Homework 1/backend"
npm install
npm run dev
```

The backend must be available at:

http://localhost:5000

Configure the Homework 1 environment variables before
starting the backend.

### 2. Start the Homework 2 Frontend

Open a separate terminal:

```bash
cd "Homework 2/frontend"
npm install
```

Create a .env file using .env.example:

```env
VITE_API_BASE_URL=/api/v2
```

Start the development server:

```bash
npm run dev
```

Development URL:

http://localhost:5174

### 3. Production Preview

```bash
npm run build
npm run preview
```

Preview URL:

http://localhost:4174

The Vite proxy forwards API requests to the Homework 1
backend during development and local production preview.

## Chat Commands

| Command    | Description                           |
| ---------- | ------------------------------------- |
| /telemetry | Inspect selected evidence telemetry   |
| /timeline  | Compare available evidence timestamps |
| /appeal    | Prepare an appeal with human consent  |

Unsupported commands cannot execute arbitrary tools.

## Agent Discovery

- /llms.txt
- /robots.txt

The discovery directory documents available tools,
API endpoints, rate limits, and mutation restrictions.

## Testing

```bash
node --test tests/*.test.js
npm run lint
npm run build
```

The project contains 70 automated test cases covering
validation, tool execution, lifecycle, security,
rate limiting, and human consent.

Actual verification results are documented in
[TEST_RESULTS.md](docs/TEST_RESULTS.md).

## Documentation

- [Task Decomposition](TASK_DECOMPOSITION.md)
- [Project Rules](project-rules.md)
- [AI Failure Audit](AI_FAILURE_AUDIT.md)
- [Code Contract](docs/CODE_CONTRACT.md)
- [Test Results](docs/TEST_RESULTS.md)

## Known Limitations

- The application depends on the Homework 1 backend.
- Official ban records are currently unavailable.
- Demo evidence is not independently verified.
- FPS classification uses stored telemetry values.
- The local chat copilot uses deterministic commands.
- WebMCP availability depends on browser support.
- Rate limiting is client-side and per tool instance.
- Approved appeal drafts are stored in memory.
- No automatic appeal publishing is implemented.
- Public production hosting requires additional configuration.

## Academic Purpose

This project is developed for Lab 5 of the Software
Engineering curriculum at UIT-VNUHCM.

Demo evidence must not be treated as verified proof
of misconduct or innocence.
