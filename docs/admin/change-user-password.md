# Admin: Change User Password

Endpoint: `PUT /api/admin/users/:id/password`

Purpose
- Allows an administrator to set a new password for a **local-auth** user.
- Hardened for non-Google (email/password) accounts: admin re-auth, stronger passwords, audit logging, and JWT invalidation.

Permissions
- Requires a valid JWT belonging to a user with role `admin`.
- Full path: `/api/admin/users/:id/password`.

Validation
- `password`: at least 10 characters, mixed case, number, and special character.
- `adminPassword`: **required** — the acting admin must confirm with their own local password.
- Local accounts only by default.
- OAuth accounts require both `force: true` and `confirmConvert: true` (destructive: clears Google linkage).

Request

```json
{
  "password": "S3cureP@ssw0rd",
  "adminPassword": "your-admin-password"
}
```

Convert OAuth → local (explicit):

```json
{
  "password": "S3cureP@ssw0rd",
  "adminPassword": "your-admin-password",
  "force": true,
  "confirmConvert": true
}
```

Side effects
- Hashes the password with bcrypt (`BCRYPT_ROUNDS`).
- Sets `password_changed_at` so existing JWTs for that user are rejected.
- Clears password reset tokens.
- Writes an `admin_audit_logs` row (`user.password_change` or denied attempts).
- Emails the user with the acting admin’s email and timestamp.

Responses
- `200` `{ "message": "Password updated successfully", "convertedFromOAuth": false, "sessionsInvalidated": true }`
- `400` validation / OAuth without convert flags / weak password
- `403` admin password missing or incorrect
- `404` user not found

Recovery note
- Previous passwords **cannot** be restored (bcrypt is one-way). Use forgot-password or this endpoint to set a new known password.
