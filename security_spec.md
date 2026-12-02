# Security Specification — US-Bangla Airlines Visa Verification Manual

## 1. Data Invariants
1. **Identity & Authentication**: All Firestore mutations and non-public reads require an authenticated, email-verified Firebase user (`request.auth != null && request.auth.token.email_verified == true`).
2. **Ownership & Anti-Spoofing**: User-submitted `audit_logs` and `analytics_events` must record `uid == request.auth.uid`, preventing staff from impersonating another UID.
3. **Immutability & Temporal Integrity**: `createdAt` is locked to `request.time` on document creation and cannot be altered on update; `audit_logs` and `analytics_events` are append-only (no client update/delete).
4. **Admin Authorization**: Modifications to `manual_countries`, listing/deleting `backups`, and viewing cross-user `audit_logs` require `isAdmin()` (bootstrapped verified owner email `radoanrasel112233@gmail.com` or an entry in `/admins/{uid}`).
5. **Path & Payload Bounds**: Every document ID matches `^[a-zA-Z0-9_\-]+$` (<= 128 chars), every string has explicit `.size()` bounds, arrays are bounded, and `hasOnly` / `hasAll` reject unknown shadow fields.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Country Write**: Creating `/manual_countries/singapore` with `request.auth == null`.
2. **Unverified Email Write**: Creating `/manual_countries/singapore` when `request.auth.token.email_verified == false`.
3. **Shadow Field Injection on Country**: Creating `/manual_countries/japan` with extra field `isVerified: true` (blocked by `keys().hasOnly(...)`).
4. **ID Poisoning on Country**: Creating `/manual_countries/../../etc/passwd` or 200-char ID (blocked by `isValidId`).
5. **Non-Admin Country Edit**: Non-admin signed-in staff updating `/manual_countries/singapore` (blocked by `isAdmin()`).
6. **Spoofed UID in Audit Log**: Signed-in user creating `/audit_logs/log1` with `uid: "other-user-uid"` != `request.auth.uid`.
7. **Audit Log Tampering**: Attempting `update` or `delete` on `/audit_logs/log1` to erase activity history.
8. **Forged Timestamp on Audit Log**: Creating `/audit_logs/log1` with backdated `createdAt` != `request.time`.
9. **Oversized String Poisoning**: Creating `/audit_logs/log1` with `details` > 500 characters.
10. **Non-Admin Blanket Audit Log Listing**: Non-admin attempting to `list` `/audit_logs` without `resource.data.uid == request.auth.uid`.
11. **Privilege Escalation into Admins**: Non-admin creating `/admins/{theirUid}` with `role: "super_admin"`.
12. **Non-Admin Backup Restore/Deletion**: Non-admin attempting to read or delete `/backups/snap1`.
