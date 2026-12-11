# TASK_DECOMPOSITION

## Homework 3: Multi-Room Real-Time Chat & Production Deploy

Student: Nguyen Duong Phuc
Student ID: 24521386

## Objective

Build a secure, responsive multi-room chat application
using React, Express 5, Mongoose 8, MongoDB Change
Streams, Pusher and Firebase Modular Authentication.

## Task 1 - Project Initialization

- [x] Initialize React and Express projects.
- [x] Install required dependencies.
- [x] Create project structure and governance files.
- [x] Configure Git secret protection.

## Task 2 - External Services Configuration

- [x] Configure MongoDB Atlas with a separate database.
- [x] Create Firebase project and register web application.
- [x] Enable Google OAuth authentication.
- [x] Configure Firebase Admin SDK.
- [x] Create Pusher Channels application.
- [x] Configure frontend and backend environment variables.
- [x] Protect credentials using .gitignore.

## Task 3 - Database and Authentication

- [x] Implement Message schema with timestamps.
- [x] Validate roomId and message content.
- [x] Implement verifyFirebaseToken middleware.
- [x] Return HTTP 401 for unauthorized requests.

## Task 4 - Real-Time Backend

- [x] Implement chat history API.
- [x] Implement authenticated message creation API.
- [x] Implement private Pusher channel authorization.
- [x] Implement scoped MongoDB Change Streams.
- [x] Implement Pusher message broadcasting.
- [x] Implement Change Stream error recovery.

End-to-end messaging and recovery verification
will be performed in Task 8.

## Task 5 - Frontend Architecture

- [x] Configure Firebase modular SDK.
- [x] Implement Google OAuth authentication.
- [x] Implement authenticated API client.
- [x] Implement pure chat reducer.
- [x] Implement split state and dispatch contexts.

## Task 6 - Multi-Room Chat

- [x] Implement Community Appeal Hub.
- [x] Implement Hen Ho Nhung Khong Yeu.
- [x] Implement message history and creation.
- [x] Implement private Pusher channels.
- [x] Implement WebSocket lifecycle cleanup.
- [x] Implement AbortController.
- [x] Prevent duplicate messages using stable IDs.
- [x] Reload message history after reconnection.

## Task 7 - Responsive UI and Accessibility

- [x] Implement responsive chat workspace.
- [x] Implement CSS container query at 600px.
- [x] Implement responsive room drawer.
- [x] Implement aria-expanded and aria-controls.
- [x] Implement minimum 44px interactive controls.
- [x] Implement keyboard focus indicators.
- [x] Implement reduced motion support.

## Task 8 - Functional and Security Testing

- [x] Verify Google OAuth login and logout.
- [x] Verify real-time messaging across two clients.
- [x] Verify room isolation.
- [x] Verify message persistence.
- [x] Verify a single active Pusher WebSocket after 21 messages.
- [x] Verify WebSocket cleanup during room switching.
- [x] Verify responsive drawer behavior.
- [x] Verify HTTP 401 for unauthorized requests.
- [x] Verify Pusher reconnection.
- [x] Verify production build.
- [x] Verify ESLint.

Limitation: MongoDB Change Stream recovery is implemented
but has not been independently fault-tested.

## Task 9 - Quality Verification

- [x] Run production build.
- [x] Run ESLint verification.
- [x] Run Lighthouse accessibility audit.
- [x] Achieve accessibility score >= 95.
- [x] Document Lighthouse results.
- [x] Complete AI_FAILURE_AUDIT.md.
- [x] Independently verify WCAG contrast ratios.
- [x] Perform final secret exposure verification.

## Task 10 - Production Deployment

- [x] Deploy Express backend to Render.
- [x] Deploy React frontend to Vercel.
- [x] Configure production environment variables.
- [x] Configure production CORS.
- [x] Configure Firebase authorized domains.
- [x] Verify production Google authentication.
- [x] Verify production real-time messaging.
- [x] Verify production API security.
- [x] Document production URLs in README.md.
