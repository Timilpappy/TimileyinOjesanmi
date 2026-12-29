/**
 * Phase 0 TDD Security Rules Verification Spec
 * Documents expected PERMISSION_DENIED outcomes for the Dirty Dozen attack payloads
 * against firestore.rules using @firebase/rules-unit-testing (run with Firebase Emulator).
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  actor: 'anonymous' | 'non_admin' | 'spoofed_unverified_admin' | 'verified_admin';
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED' | 'ALLOWED';
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unverified admin email spoof on portfolioProfile update',
    operation: 'update',
    path: '/portfolioProfile/main',
    actor: 'spoofed_unverified_admin',
    payload: { name: 'Spoofed' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-admin defacing portfolioProfile',
    operation: 'update',
    path: '/portfolioProfile/main',
    actor: 'non_admin',
    payload: { bio: 'Hacked' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow field injection on inquiry create',
    operation: 'create',
    path: '/inquiries/inq-shadow-1',
    actor: 'anonymous',
    payload: {
      name: 'Eve',
      email: 'eve@example.com',
      projectType: 'Frontend Development',
      budget: '$1,000 – $3,000',
      timeline: 'Standard (3–6 weeks)',
      message: 'Testing shadow field',
      recipientEmail: 'ojesanmitope84@gmail.com',
      status: 'new',
      isAdmin: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Status shortcutting on inquiry create',
    operation: 'create',
    path: '/inquiries/inq-status-1',
    actor: 'anonymous',
    payload: {
      name: 'Eve',
      email: 'eve@example.com',
      projectType: 'Frontend Development',
      budget: '$1,000 – $3,000',
      timeline: 'Standard (3–6 weeks)',
      message: 'Bypassing initial status',
      recipientEmail: 'ojesanmitope84@gmail.com',
      status: 'reviewed',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Client-forged createdAt timestamp on inquiry create',
    operation: 'create',
    path: '/inquiries/inq-time-1',
    actor: 'anonymous',
    payload: {
      name: 'Eve',
      email: 'eve@example.com',
      projectType: 'Frontend Development',
      budget: '$1,000 – $3,000',
      timeline: 'Standard (3–6 weeks)',
      message: 'Forged timestamp',
      recipientEmail: 'ojesanmitope84@gmail.com',
      status: 'new',
      createdAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'PII get leak on inquiries by non-admin',
    operation: 'get',
    path: '/inquiries/inq-real-1',
    actor: 'non_admin',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'PII list scrape on inquiries by anonymous user',
    operation: 'list',
    path: '/inquiries',
    actor: 'anonymous',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Invalid document ID poisoning on project create',
    operation: 'create',
    path: `/projects/${'a'.repeat(160)}`,
    actor: 'verified_admin',
    payload: { title: 'Poisoned ID' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Owner ID spoofing on project create',
    operation: 'create',
    path: '/projects/spoof-owner',
    actor: 'verified_admin',
    payload: { ownerId: 'different-user-uid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Oversized base64 string poisoning on projectAssets create',
    operation: 'create',
    path: '/projectAssets/bizflow',
    actor: 'verified_admin',
    payload: {
      projectId: 'bizflow',
      afterImageDataUrl: `data:image/jpeg;base64,${'A'.repeat(400000)}`,
      beforeImageDataUrl: '',
      isPublic: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Type poisoning on project update',
    operation: 'update',
    path: '/projects/bizflow',
    actor: 'verified_admin',
    payload: { title: 12345 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Self-assigned admin escalation',
    operation: 'create',
    path: '/admins/attacker-uid',
    actor: 'non_admin',
    payload: { email: 'attacker@example.com', active: true },
    expected: 'PERMISSION_DENIED',
  },
];
