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

- [ ] Implement pure useReducer.
- [ ] Implement Split Context providers.
- [ ] Implement Firebase Modular Google Login.
- [ ] Attach Firebase ID tokens to API requests.

## Task 6 - Multi-Room Chat

- [ ] Implement Community Appeal Hub.
- [ ] Implement Hen Ho Nhung Khong Yeu room.
- [ ] Implement useRealtimeRoom hook.
- [ ] Prevent duplicate messages using stable IDs.
- [ ] Implement WebSocket cleanup.

## Task 7 - Responsive UI and Accessibility

- [ ] Implement CSS container queries at 600px.
- [ ] Implement accessible drawer with aria-expanded.
- [ ] Ensure minimum 44x44px touch targets.
- [ ] Ensure minimum 4.5:1 text contrast.
- [ ] Implement aria-live for incoming messages.

## Task 8 - Functional and Security Testing

- [ ] Verify Google Authentication.
- [ ] Verify HTTP 401 for invalid tokens.
- [ ] Verify real-time messaging across clients.
- [ ] Verify room isolation.
- [ ] Verify one active WebSocket across 20+ messages.
- [ ] Verify cleanup when switching rooms.

## Task 9 - Quality Verification

- [ ] Achieve Lighthouse Accessibility >= 95.
- [ ] Complete AI_FAILURE_AUDIT.md.
- [ ] Complete TEST_RESULTS.md.
- [ ] Verify no committed API secrets.

## Task 10 - Production Deployment

- [ ] Deploy backend to Render.
- [ ] Deploy frontend to Vercel.
- [ ] Configure production environment variables.
- [ ] Verify deployed authentication and chat.
- [ ] Document deployed URLs in README.md.
