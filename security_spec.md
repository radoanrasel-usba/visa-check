# Security Specification — US-Bangla Airlines Visa Verification Manual

## 1. Data Invariants
1. **Identity & Authentication**: All Firestore mutations and operational reads (`audit_logs`, `analytics_events`, `backups`, `admins`) require an authenticated, email-verified Firebase user (`request.auth != null && request.auth.token.email_verified == true`). Non-PII reference documents in `manual_countries` allow live read-only access (`order >= 0`) so check-in staff can receive real-time manual updates with or without Google Sign-In.
2. **Ownership & Anti-Spoofing**: User-submitted `audit_logs` and `analytics_events` must record `uid == request.auth.uid`, preventing staff from impersonating another UID.
3. **Immutability & Temporal Integrity**: `createdAt` is locked to `request.time` on document creation and cannot be altered on update; `audit_logs` and `analytics_events` are append-only (no client update/delete).
4. **Tiered Admin Authorization (Add/Edit vs. Delete)**:
   - **Admin (`isAdmin()`)**: Can create and edit `manual_countries` (cannot delete countries or drop existing `airports`, `visaCategories`, or `verificationLinks`), create scheduled/manual `backups`, and read `analytics_events`.
   - **Super Admin (`isSuperAdmin()`)**: Bootstrapped verified owner email `radoanrasel112233@gmail.com` or `/admins/{uid}` with `role == 'super_admin'`. Exclusively permitted to delete `manual_countries` or structured sections, read/delete/restore `backups`, read cross-user `audit_logs`, and manage `/admins/{uid}`.
5. **Path & Payload Bounds**: Every document ID matches `^[a-zA-Z0-9_\-]+$` (<= 128 chars), every string has explicit `.size()` bounds, arrays are bounded, and `hasOnly` / `hasAll` reject unknown shadow fields.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Country Write**: Creating or deleting `/manual_countries/singapore` with `request.auth == null`.
2. **Unverified Email Write**: Creating `/manual_countries/singapore` when `request.auth.token.email_verified == false`.
3. **Shadow Field Injection on Country**: Creating `/manual_countries/japan` with extra field `isVerified: true` (blocked by `keys().hasOnly(...)`).
4. **ID Poisoning on Country**: Creating `/manual_countries/../../etc/passwd` or 200-char ID (blocked by `isValidId`).
5. **Regular Admin Deleting Country or Sections**: Regular `admin` (`role == 'admin'`) deleting `/manual_countries/singapore` or submitting an update that reduces `visaCategories.size()`, `airports.size()`, or `verificationLinks.size()` (blocked by `isSuperAdmin()`).
6. **Spoofed UID in Audit Log**: Signed-in user creating `/audit_logs/log1` with `uid: "other-user-uid"` != `request.auth.uid`.
7. **Audit Log Tampering**: Attempting `update` or `delete` on `/audit_logs/log1` to erase activity history.
8. **Forged Timestamp on Audit Log**: Creating `/audit_logs/log1` with backdated `createdAt` != `request.time`.
9. **Oversized String Poisoning**: Creating `/audit_logs/log1` with `details` > 500 characters.
10. **Non-Super-Admin Blanket Audit Log Listing**: Staff or regular `admin` attempting to `list` cross-user `/audit_logs`.
11. **Privilege Escalation into Super Admin**: Staff or regular `admin` creating/updating `/admins/{theirUid}` with `role: "super_admin"` (blocked by `isSuperAdmin()`).
12. **Non-Super-Admin Backup Restore/Deletion**: Staff or regular `admin` attempting to read or delete `/backups/snap1`.
