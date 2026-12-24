/** The same roles as the API (`modules/accounts/permissions.ts`). What each may do comes with the session. */
export const ROLES = ['owner', 'editor', 'sales'] as const;
export type Role = (typeof ROLES)[number];

export interface TeamMember {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: Role;
  readonly status: 'invited' | 'active' | 'disabled';
  readonly inviteExpiresAt?: string;
  readonly lastSeenAt?: string;
}

export interface Me extends TeamMember {
  readonly access: { readonly read: readonly string[]; readonly write: readonly string[] };
}

export interface AuditEntry {
  readonly id: string;
  readonly at: string;
  readonly actorId: string;
  readonly actorName: string;
  readonly area: string;
  readonly action: 'create' | 'update' | 'delete' | 'run';
  readonly target: string;
  readonly fields: readonly string[];
}
