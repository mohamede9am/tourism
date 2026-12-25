/** Who may do what. The API checks this on every admin request; the dashboard only hides what would be refused. */
export const ROLES = ['owner', 'editor', 'sales'] as const;
export type Role = (typeof ROLES)[number];
export type Access = 'read' | 'write';

interface Rule {
  /** The start of the path after `/api/admin/`. The longest match decides. */
  readonly area: string;
  readonly read: readonly Role[];
  readonly write: readonly Role[];
}

const ALL = ROLES;
const OWNER = ['owner'] as const;
const EDITORS = ['owner', 'editor'] as const;
const SALES = ['owner', 'sales'] as const;

/** An area with no rule here is the owner's alone, so a new module starts closed. */
export const RULES: readonly Rule[] = [
  { area: 'notes', read: ALL, write: ALL },
  { area: 'measure', read: ALL, write: OWNER },
  { area: 'reviews', read: ALL, write: ALL },
  { area: 'questions', read: ALL, write: ALL },
  { area: 'content', read: EDITORS, write: EDITORS },
  { area: 'media', read: EDITORS, write: EDITORS },
  { area: 'redirects', read: EDITORS, write: EDITORS },
  { area: 'seo', read: EDITORS, write: EDITORS },
  // Which Google account the reports come from.
  { area: 'seo/google', read: OWNER, write: OWNER },
  { area: 'writer', read: EDITORS, write: EDITORS },
  { area: 'publishing', read: EDITORS, write: EDITORS },
  // Sales reads the catalogue to open days and prices for a tour, and changes none of it.
  { area: 'catalog', read: ALL, write: EDITORS },
  { area: 'packages', read: ALL, write: EDITORS },
  { area: 'leads', read: SALES, write: SALES },
  { area: 'bookings', read: SALES, write: SALES },
  { area: 'coupons', read: SALES, write: SALES },
  { area: 'availability', read: SALES, write: SALES },
  { area: 'payments', read: SALES, write: OWNER },
  // What the partner charges and what is left for us.
  { area: 'partner', read: OWNER, write: OWNER },
  // Who may read what was sent may also try a failed one again; what goes by itself is the owner's choice.
  { area: 'messaging', read: SALES, write: OWNER },
  { area: 'messaging/log', read: SALES, write: SALES },
  { area: 'integrations', read: SALES, write: SALES },
  { area: 'channels', read: SALES, write: SALES },
  // Its answers draw on bookings, so it is open to whoever may read those.
  { area: 'assistant', read: SALES, write: SALES },
];

const covers = (area: string, path: string): boolean => path === area || path.startsWith(`${area}/`);

const ruleFor = (path: string): Rule | undefined =>
  RULES.filter(({ area }) => covers(area, path)).sort((one, other) => other.area.length - one.area.length)[0];

export const may = (role: Role, access: Access, path: string): boolean =>
  (ruleFor(path)?.[access] ?? OWNER).includes(role as never);

/** What a role can open and change, for the dashboard to draw its menu from. */
export const accessOf = (role: Role): Record<Access, string[]> => {
  const areas = [...RULES.map(({ area }) => area), 'settings', 'users', 'audit'];
  return {
    read: areas.filter((area) => may(role, 'read', area)),
    write: areas.filter((area) => may(role, 'write', area)),
  };
};
