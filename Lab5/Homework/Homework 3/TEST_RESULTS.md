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

## Lighthouse Quality Verification

Environment: Production preview (localhost:4173)
Device: Desktop

| Category       | Score | Status   |
| -------------- | ----: | -------- |
| Performance    |   100 | Recorded |
| Accessibility  |   100 | PASS     |
| Best Practices |    96 | Recorded |
| SEO            |    91 | Recorded |

Required accessibility score: >= 95.
Actual accessibility score: 100.

The application meets the required Lighthouse
accessibility threshold.

## WCAG Contrast Verification

| Foreground | Background | Contrast | Required | Status |
| ---------- | ---------- | -------: | -------: | ------ |
| #F8FAFC    | #161F30    |   15.8:1 |    4.5:1 | PASS   |
| #161F30    | #F8FAFC    |   15.8:1 |    4.5:1 | PASS   |

## Production Deployment Verification

| Test                           | Result |
| ------------------------------ | ------ |
| Render backend deployment      | PASS   |
| Vercel frontend deployment     | PASS   |
| API health check               | PASS   |
| Google OAuth                   | PASS   |
| Pusher authorization           | PASS   |
| Real-time messaging            | PASS   |
| Room isolation                 | PASS   |
| Message persistence            | PASS   |
| Production CORS                | PASS   |
| Unauthorized API request (401) | PASS   |

## Final Lighthouse Results

| Category       | Score |
| -------------- | ----: |
| Performance    |   100 |
| Accessibility  |   100 |
| Best Practices |    96 |
| SEO            |    91 |

Accessibility requirement: >= 95.
Result: PASS.

## Known Limitations

- Render Free may experience cold-start delays.
- MongoDB Change Stream recovery is implemented
  but has not been independently fault-tested.
