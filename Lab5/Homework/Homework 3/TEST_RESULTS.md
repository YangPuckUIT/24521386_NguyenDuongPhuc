## Functional and Security Testing

| Test Case           | Expected Result                         | Actual Result          | Status |
| ------------------- | --------------------------------------- | ---------------------- | ------ |
| Google OAuth        | Successful login                        | Successful login       | PASS   |
| Sign out            | Return to login page                    | Returned to login page | PASS   |
| Real-time messaging | Both clients receive messages           | Messages synchronized  | PASS   |
| Room isolation      | No cross-room messages                  | Rooms isolated         | PASS   |
| Message persistence | History retained after refresh          | History retained       | PASS   |
| WebSocket stability | One active connection after 21 messages | One active connection  | PASS   |
| WebSocket cleanup   | Previous connection closed              | Connection cleaned up  | PASS   |
| Responsive drawer   | Opens and closes correctly              | Working correctly      | PASS   |
| Missing token       | HTTP 401                                | HTTP 401               | PASS   |
| Invalid token       | HTTP 401                                | HTTP 401               | PASS   |
| Pusher reconnection | Connection restored                     | Connection restored    | PASS   |
| Production build    | Successful build                        | Successful build       | PASS   |
| ESLint              | No errors                               | No errors              | PASS   |

## Pending Verification

- Lighthouse accessibility score >= 95.
- WCAG contrast verification.
- MongoDB Change Stream fault recovery.
- Production deployment.
- Production authentication and real-time messaging.
