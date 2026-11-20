# Pixzora — API Conventions & Standards

## 1. API Architecture Overview

- **Protocol**: RESTful JSON over HTTPS
- **Base Prefix**: `/api/v1`
- **Serialization**: Standard JSON with camelCase property naming.

---

## 2. Standardized Response Envelope

Every API response emitted by Pixzora conforms to a standardized JSON schema:

### Success Response:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Work item retrieved successfully",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 25,
    "total": 142,
    "totalPages": 6
  }
}
```

### Error Response:
```json
{
  "success": false,
  "statusCode": 403,
  "error": {
    "code": "FORBIDDEN_RESOURCE_ACCESS",
    "message": "You do not have permission to view internal comments on this item",
    "details": []
  }
}
```

---

## 3. Standard HTTP Status Codes

- `200 OK`: Successful read or update.
- `201 Created`: Successful resource creation (e.g., project, task).
- `204 No Content`: Successful deletion.
- `400 Bad Request`: Validation failure (Zod error details included).
- `401 Unauthorized`: Authentication missing, expired, or invalid.
- `403 Forbidden`: Authenticated, but lacks required permission or scope.
- `404 Not Found`: Resource does not exist or user lacks visibility.
- `409 Conflict`: Unique constraint violation (e.g. duplicate email or project key).
- `422 Unprocessable Entity`: Business invariant violated (e.g. support contract expired).
- `429 Too Many Requests`: Rate limit exceeded.
- `500 Internal Server Error`: Unhandled server exception with correlation ID.

---

## 4. Pagination, Sorting & Filtering

Standard query parameters accepted across list endpoints:
- `page`: 1-based page number (default: 1).
- `limit`: Number of items per page (default: 20, max: 100).
- `sort`: Field name with optional `-` prefix for descending (e.g. `?sort=-createdAt`).
- `filter`: Explicit query parameters matching allowed schema keys (e.g. `?status=IN_PROGRESS&priority=HIGH`).
- `search`: Case-insensitive text query (e.g. `?search=OAuth`).
