# Security Specification — Ojesanmi Timileyin Portfolio

## 1. Data Invariants
1. **Profile Integrity**: Only `/portfolioProfile/main` can be read publicly or updated by the verified admin (`ojesanmitope84@gmail.com` with `email_verified == true` or existence in `/admins/{uid}`).
2. **Project Ownership & Shape**: Public visitors can read/list `/projects` metadata (`limit(50)`). Only verified admin can create/update/delete `/projects/{projectId}`, with `ownerId == request.auth.uid` immutable on updates and `createdAt == request.time` immutable on updates.
3. **Separated Screenshot Assets**: Compressed uploaded screenshots live in `/projectAssets/{projectId}`, capped at 380,000 characters each for `afterImageDataUrl` and `beforeImageDataUrl`, with `isPublic == true` enforced on `list` queries and admin-only writes.
4. **Strict PII Isolation for Contact Briefs**: Visitors can publicly `create` documents in `/inquiries/{inquiryId}` only if `status == 'new'`, `recipientEmail == 'ojesanmitope84@gmail.com'`, and `createdAt == request.time`. Only the verified admin can `get`, `list`, `update`, or `delete` inquiries.
5. **Immutable Admin Allowlist**: `/admins/{adminUid}` cannot be written from client SDKs.
6. **Strict Schema Enforcement**: Every write rejects unknown ("shadow") fields via `hasAll` + `hasOnly` on create and `affectedKeys().hasOnly(...)` on update, always wrapped by the entity `isValid*` helper.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unverified Admin Spoof (Profile Write)**: Auth `{ email: "ojesanmitope84@gmail.com", email_verified: false }` writing `/portfolioProfile/main` -> **PERMISSION_DENIED**.
2. **Non-Admin Profile Defacement**: Signed-in attacker `{ email: "attacker@example.com", email_verified: true }` updating `/portfolioProfile/main` -> **PERMISSION_DENIED**.
3. **Shadow Field Injection on Inquiry Create**: `{ name: "Eve", email: "eve@test.com", projectType: "Frontend", budget: "$1k", timeline: "ASAP", message: "Hi", recipientEmail: "ojesanmitope84@gmail.com", status: "new", isAdmin: true }` -> **PERMISSION_DENIED**.
4. **Inquiry Status Tampering on Create**: Public visitor creating inquiry with `status: "reviewed"` -> **PERMISSION_DENIED**.
5. **Client-Forged Timestamp on Inquiry Create**: Public visitor submitting `createdAt: "2020-01-01T00:00:00Z"` instead of server `request.time` -> **PERMISSION_DENIED**.
6. **PII Read Leak (Inquiry Get)**: Authenticated non-admin calling `getDoc('/inquiries/abc123')` -> **PERMISSION_DENIED**.
7. **PII Query Scrape (Inquiry List)**: Unauthenticated or non-admin calling `getDocs(collection(db, 'inquiries'))` -> **PERMISSION_DENIED**.
8. **Project ID Poisoning**: Creating `/projects/` with a 1500-char or invalid symbol ID (`../admin$`) -> **PERMISSION_DENIED**.
9. **Project Owner Spoofing**: Admin creating a project with `ownerId: "someone-else-uid"` -> **PERMISSION_DENIED**.
10. **Asset Resource Poisoning**: Creating `/projectAssets/bizflow` with `afterImageDataUrl` > 380,000 chars -> **PERMISSION_DENIED**.
11. **Project Value Poisoning on Update**: Updating `title` to a number `12345` or string > 120 chars -> **PERMISSION_DENIED**.
12. **Self-Assigned Admin Escalation**: Signed-in user calling `setDoc('/admins/' + uid, { email: "user@test.com", active: true })` -> **PERMISSION_DENIED**.
