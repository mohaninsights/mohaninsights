# Security Specification — MohanInsights Firestore

## 1. Data Invariants
1. **Strict Admin Gate**: All internal agency collections (`leads`, `clients`, `projects`, `tasks`, `team`, `services`, `portfolio`, `caseStudies`, `pages`, `testimonials`, `media`, `invoices`, `activities`, `settings`, `rolePermissions`, `meta`, `admins`) require `isAdmin()`, defined strictly as a signed-in user with `email_verified == true` who is either the bootstrapped owner (`mohankaka172004@gmail.com`) or has an existing document at `/admins/{request.auth.uid}`.
2. **Public Blog Read Isolation**: Visitors may `get` or `list` `/blogPosts/{postId}` **only** when `resource.data.status == 'Published'`. Drafts are strictly restricted to `isAdmin()`.
3. **No Self-Assigned Privileges**: Only `isAdmin()` may create or modify `/admins/{uid}`. Clients cannot elevate roles by creating user documents.
4. **Schema Integrity & Size Guards**: Every `create` and `update` calls a dedicated `isValid[Entity](incoming())` validator enforcing exact required/allowed keys (`hasAll` + `hasOnly` on create), field types, enum allowlists, and strict `.size()` limits on every string and array.
5. **Path Variable Hardening**: Every single-document `get`, `create`, `update`, and `delete` checks `isValidId(id)` matching `^[a-zA-Z0-9_\-]+$` (<= 128 chars).
6. **Temporal Integrity**: `admins.createdAt`, `activities.createdAt`, and `meta.seededAt` require `request.time`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Lead Read**: Anonymous `GET /leads/lead-1` → DENIED.
2. **Unauthenticated Blog Draft Read**: Anonymous `GET /blogPosts/bl-1` where `status: 'Draft'` → DENIED.
3. **Unauthenticated Blog List Without Published Filter**: Anonymous `LIST /blogPosts` without `where('status', '==', 'Published')` → DENIED.
4. **Email Spoofing Admin Check**: Authenticated user with `email: 'mohankaka172004@gmail.com'` and `email_verified: false` reading `/invoices` → DENIED.
5. **Self-Admin Escalation**: Authenticated non-admin calling `SET /admins/{ownUid}` → DENIED.
6. **Shadow Field Injection**: Admin creating a blog post with extra field `{ isFeatured: true }` → DENIED (`hasOnly`).
7. **Oversized Content Poisoning**: Admin writing a `blogPosts` document with `content` > 50,000 chars → DENIED.
8. **ID Poisoning**: Admin creating `/leads/bad$id/..` (invalid characters or > 128 chars) → DENIED.
9. **Client Timestamp Forgery**: Admin writing `/activities/act-1` with client-supplied `createdAt` not equal to `request.time` → DENIED.
10. **Unbounded Array Exhaustion**: Admin saving a `clients` doc with 51 items in `notes` → DENIED (`size() <= 50`).
11. **Invalid Enum Status**: Admin updating `/invoices/inv-1` with `status: 'Forgiven'` → DENIED.
12. **Public Mutation Attempt**: Non-admin user updating a published `/blogPosts/bl-1` title → DENIED.
