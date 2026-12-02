/**
 * Phase 0 Security Rules Verification Spec (Dirty Dozen Assertions)
 * Verifies data invariants matching firestore.rules and firebase-blueprint.json.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collection: string;
  operation: 'create' | 'update' | 'delete' | 'get' | 'list';
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_TESTS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated country write',
    collection: 'manual_countries/singapore',
    operation: 'create',
    auth: null,
    payload: { id: 'singapore', name: 'Singapore' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified email country write',
    collection: 'manual_countries/singapore',
    operation: 'create',
    auth: { uid: 'u1', email: 'radoanrasel112233@gmail.com', email_verified: false },
    payload: { id: 'singapore', name: 'Singapore' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow field injection on country',
    collection: 'manual_countries/japan',
    operation: 'create',
    auth: { uid: 'admin1', email: 'radoanrasel112233@gmail.com', email_verified: true },
    payload: { id: 'japan', name: 'Japan', isVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'ID poisoning on country',
    collection: 'manual_countries/' + 'a'.repeat(200),
    operation: 'create',
    auth: { uid: 'admin1', email: 'radoanrasel112233@gmail.com', email_verified: true },
    payload: { id: 'a'.repeat(200), name: 'Bad' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Non-admin country update',
    collection: 'manual_countries/singapore',
    operation: 'update',
    auth: { uid: 'staff1', email: 'staff@usba.com', email_verified: true },
    payload: { name: 'Hacked Singapore' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Spoofed UID in audit log',
    collection: 'audit_logs/log1',
    operation: 'create',
    auth: { uid: 'staff1', email: 'staff@usba.com', email_verified: true },
    payload: { id: 'log1', uid: 'other-user-uid', staffName: 'Spoofer', usbaId: 'USBA-999' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Audit log deletion tampering',
    collection: 'audit_logs/log1',
    operation: 'delete',
    auth: { uid: 'admin1', email: 'radoanrasel112233@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Forged backdated timestamp on audit log',
    collection: 'audit_logs/log2',
    operation: 'create',
    auth: { uid: 'staff1', email: 'staff@usba.com', email_verified: true },
    payload: { id: 'log2', uid: 'staff1', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Oversized string poisoning in audit log',
    collection: 'audit_logs/log3',
    operation: 'create',
    auth: { uid: 'staff1', email: 'staff@usba.com', email_verified: true },
    payload: { id: 'log3', uid: 'staff1', details: 'x'.repeat(501) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Non-admin blanket audit log listing',
    collection: 'audit_logs',
    operation: 'list',
    auth: { uid: 'staff1', email: 'staff@usba.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Privilege escalation into admins',
    collection: 'admins/staff1',
    operation: 'create',
    auth: { uid: 'staff1', email: 'staff@usba.com', email_verified: true },
    payload: { uid: 'staff1', email: 'staff@usba.com', role: 'super_admin' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Non-admin backup restore/delete',
    collection: 'backups/snap1',
    operation: 'delete',
    auth: { uid: 'staff1', email: 'staff@usba.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
];
