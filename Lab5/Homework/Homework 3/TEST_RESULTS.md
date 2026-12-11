# TEST_RESULTS

## Backend Verification

| Test Case                     | Expected   | Actual     | Result |
| ----------------------------- | ---------- | ---------- | ------ |
| Backend startup               | Successful | Successful | PASS   |
| MongoDB connection            | Connected  | Connected  | PASS   |
| Health check                  | HTTP 200   | HTTP 200   | PASS   |
| Missing token                 | HTTP 401   | HTTP 401   | PASS   |
| Invalid token                 | HTTP 401   | HTTP 401   | PASS   |
| Unauthorized message creation | HTTP 401   | HTTP 401   | PASS   |

## Pending Verification

- Google OAuth login.
- Authenticated message creation.
- Real-time message delivery.
- Room isolation.
- Single WebSocket across 20+ messages.
- Change Stream recovery.
- Responsive drawer.
- Lighthouse accessibility.
- Production deployment.
