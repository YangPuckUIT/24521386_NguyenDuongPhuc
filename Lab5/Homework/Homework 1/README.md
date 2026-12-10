# Evidence Archive — Himass & TanVuu

A telemetry reels platform developed for Lab 5,
Homework 1 at the University of Information Technology
(UIT), VNU-HCM.

The application combines a vertical video archive,
telemetry visualization, and concurrency-safe
community endorsements.

## Features

- Vertical video feed with CSS scroll snapping.
- Automatic playback using IntersectionObserver.
- Recoil telemetry HUD with FPS, recoil angle,
  and synchronization offset.
- CSS-based telemetry marquee.
- Player and tournament stage filtering.
- Atomic endorsements with duplicate protection.
- Responsive layout and accessible media controls.
- Reduced-motion support.

## Technology Stack

| Layer            | Technology                     |
| ---------------- | ------------------------------ |
| Frontend         | React 19, Vite, CSS            |
| State Management | useReducer, Split Context      |
| Backend          | Node.js, Express 5             |
| Database         | MongoDB Atlas, Mongoose 8      |
| Testing          | Node.js Test Runner, Supertest |

## Architecture

```mermaid
flowchart LR
    A[React Frontend] -->|REST API| B[Express 5]
    B --> C[Service Layer]
    C --> D[Mongoose 8]
    D --> E[(MongoDB Atlas)]
```

The frontend uses a pure reducer and separate state
and dispatch contexts. Filtering is derived directly
from the application state.

The backend separates routes, controllers, services,
and database models.

Endorsements use a compound unique index and a
MongoDB transaction to prevent duplicate signatures
and lost counter updates.

## Project Structure

```text
Homework 1/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── services/
│   │   └── utils/
│   └── tests/
├── frontend/
│   ├── public/
│   │   └── videos/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── reducers/
│   │   ├── services/
│   │   ├── styles/
│   │   └── utils/
│   └── tests/
├── docs/
├── AI_FAILURE_AUDIT.md
├── TASK_DECOMPOSITION.md
└── project-rules.md
```

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm
- MongoDB Atlas or a compatible replica set

### Backend

```bash
cd backend
npm ci
```

Create `.env` from `.env.example` and configure
the MongoDB connection string.

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
CLIENT_ORIGIN=http://localhost:5173,http://localhost:4173
```

Seed the database and start the server:

```bash
npm run seed
npm run dev
```

### Frontend

Open another terminal:

```bash
cd frontend
npm ci
```

Create `.env` from `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api/v2
```

Start the frontend:

```bash
npm run dev
```

## Local Services

| Service            | URL                              |
| ------------------ | -------------------------------- |
| Frontend           | http://localhost:5173            |
| Production Preview | http://localhost:4173            |
| Backend            | http://localhost:5000            |
| Health Check       | http://localhost:5000/api/health |

## API Reference

| Method | Endpoint                     | Description           |
| ------ | ---------------------------- | --------------------- |
| GET    | /api/health                  | Service health        |
| GET    | /api/v2/reels                | List and filter reels |
| GET    | /api/v2/reels/:id            | Retrieve reel details |
| GET    | /api/v2/reels/:id/telemetry  | Retrieve telemetry    |
| PATCH  | /api/v2/reels/:id/endorse    | Submit endorsement    |
| POST   | /api/v2/reels/:id/signatures | Submit signature      |

See [API Documentation](docs/API.md) for request
and response examples.

## Telemetry Classification

| FPS              | Status   |
| ---------------- | -------- |
| >= 59.4          | NOMINAL  |
| >= 55 and < 59.4 | MARGINAL |
| < 55             | DESYNC   |

Telemetry values are displayed from stored metadata,
not measured directly from video playback.

## Testing

### Frontend

```bash
cd frontend
npm test
npm run lint
npm run build
```

### Backend

Create `.env.test` from `.env.test.example` and
configure a separate test database.

```bash
cd backend
npm test
```

### Test Coverage

| Test Suite          | Test Cases |
| ------------------- | ---------: |
| Telemetry utilities |         11 |
| Reel reducer        |         11 |
| REST API            |         12 |
| Atomic endorsements |          8 |
| Total               |         42 |

The endorsement tests include concurrent requests,
duplicate detection, and counter consistency.

## Security and Limitations

- Environment variables are excluded from Git.
- CORS uses an explicit origin allowlist.
- Endorsements use SHA-256 voter fingerprints.
- Compound unique indexes prevent duplicate signatures.
- MongoDB transactions protect counter consistency.
- Voter identification uses a browser UUID and IP
  address, rather than authenticated user accounts.
- Demo videos and telemetry are not verified evidence
  of the actual esports case.

## Engineering Documentation

- [Task Decomposition](TASK_DECOMPOSITION.md)
- [AI Failure Audit](AI_FAILURE_AUDIT.md)
- [Project Rules](project-rules.md)
- [API Documentation](docs/API.md)

## Author

Nguyen Duong Phuc — 24521386

University of Information Technology, VNU-HCM

Lab 5 — Homework 1
