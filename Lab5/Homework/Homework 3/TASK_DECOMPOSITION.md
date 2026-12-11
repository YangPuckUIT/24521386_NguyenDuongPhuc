# TASK_DECOMPOSITION

## Homework 3: Multi-Room Real-Time Chat & Production Deploy

Student: Nguyen Duong Phuc
Student ID: 24521386

## Objective

Build a secure, responsive multi-room chat application
using React, Express 5, Mongoose 8, MongoDB Change
Streams, Pusher and Firebase Modular Authentication.

## Task 1 - Project Initialization

- [ ] Initialize React and Express projects.
- [ ] Install required dependencies.
- [ ] Create project structure and governance files.
- [ ] Configure Git secret protection.

## Task 2 - External Services Configuration

- [ ] Reuse MongoDB Atlas cluster from Homework 1.
- [ ] Configure a separate Homework 3 database.
- [ ] Configure Firebase Google Authentication.
- [ ] Configure Pusher Channels.
- [ ] Document environment variables.

## Task 3 - Database and Authentication

- [ ] Implement Message schema with timestamps.
- [ ] Validate roomId and message content.
- [ ] Implement verifyFirebaseToken middleware.
- [ ] Return HTTP 401 for unauthorized requests.

## Task 4 - Real-Time Backend

- [ ] Implement chat history API.
- [ ] Implement authenticated message creation API.
- [ ] Implement scoped MongoDB Change Streams.
- [ ] Broadcast messages through Pusher.
- [ ] Handle Change Stream errors and recovery.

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
