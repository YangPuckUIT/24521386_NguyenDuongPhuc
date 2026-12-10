# API Documentation

## Base URL

```text
http://localhost:5000/api/v2
```

All API responses use JSON.

## 1. Health Check

```http
GET /api/health
```

| Status | Description                    |
| ------ | ------------------------------ |
| 200    | Service and database available |
| 503    | Database unavailable           |

## 2. List Reels

```http
GET /api/v2/reels
```

### Query Parameters

| Parameter | Type    | Default  | Description                 |
| --------- | ------- | -------- | --------------------------- |
| player    | string  | Optional | Himass or TanVuu            |
| stage     | string  | Optional | Tournament stage            |
| page      | integer | 1        | Current page                |
| limit     | integer | 10       | Items per page, maximum 100 |

### Example Request

```http
GET /api/v2/reels?player=Himass&page=1&limit=10
```

### Example Response

```json
{
  "data": [
    {
      "_id": "example-reel-id",
      "player": "Himass",
      "title": "Himass - Handcam Review",
      "stage": "Demo Stage A",
      "videoUrl": "/videos/demo-01.mp4",
      "endorsements": 0,
      "verificationStatus": "demo",
      "telemetry": {
        "fps": 60,
        "verticalRecoilDeg": 14.2,
        "syncOffsetMs": 0
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

## 3. Retrieve Reel Details

```http
GET /api/v2/reels/:id
```

Returns the selected reel inside a `data` object.

| Status | Description         |
| ------ | ------------------- |
| 200    | Reel found          |
| 400    | Invalid resource ID |
| 404    | Reel not found      |

## 4. Retrieve Telemetry

```http
GET /api/v2/reels/:id/telemetry
```

### Example Response

```json
{
  "data": {
    "reelId": "example-reel-id",
    "player": "Himass",
    "stage": "Demo Stage A",
    "telemetry": {
      "fps": 60,
      "verticalRecoilDeg": 14.2,
      "syncOffsetMs": 0
    },
    "verificationStatus": "demo"
  }
}
```

## 5. Submit Endorsement

```http
PATCH /api/v2/reels/:id/endorse
Content-Type: application/json
```

### Request Body

```json
{
  "voterId": "550e8400-e29b-41d4-a716-446655440000"
}
```

The voter ID must be a valid UUID v4.

### Successful Response

```json
{
  "message": "Endorsement successful",
  "data": {
    "_id": "example-reel-id",
    "endorsements": 1
  }
}
```

### Duplicate Response

HTTP 409 Conflict

```json
{
  "error": "You have already endorsed this reel"
}
```

## 6. Submit Signature

```http
POST /api/v2/reels/:id/signatures
Content-Type: application/json
```

This endpoint uses the same endorsement service
and duplicate protection as the PATCH endpoint.

## 7. Endorsement Lifecycle

```mermaid
flowchart TD
    A[Endorsement Request] --> B[Validate Input]
    B --> C[Generate SHA-256 Voter Hash]
    C --> D[Start MongoDB Transaction]
    D --> E[Insert AppealSignature]
    E --> F{Duplicate Signature?}
    F -->|Yes| G[Abort Transaction]
    G --> H[409 Conflict]
    F -->|No| I[Atomic Counter Increment]
    I --> J[Commit Transaction]
    J --> K[200 OK]
```

The compound unique index is defined on:

```javascript
{ reelId: 1, voterHash: 1 }
```

The counter is updated using:

```javascript
{
  $inc: {
    endorsements: 1;
  }
}
```

Both operations run within a MongoDB transaction.

## 8. HTTP Status Codes

| Status | Meaning               |
| ------ | --------------------- |
| 200    | Successful request    |
| 400    | Invalid input         |
| 404    | Resource not found    |
| 409    | Duplicate endorsement |
| 500    | Internal server error |
| 503    | Service unavailable   |

## 9. Security

- Explicit CORS origin allowlist.
- Helmet security middleware.
- Input validation.
- Environment-based configuration.
- SHA-256 voter fingerprints.
- Compound unique index.
- Transaction-based endorsement consistency.

The current voter identity mechanism is intended
for demonstration and does not provide authenticated
one-person-one-vote guarantees.
