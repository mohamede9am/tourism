'use client';

import { ROLES, type Role } from '@/lib/dashboard/team/types';
import { useDash } from '../providers';
import { cn } from '../ui/button';

/** The roles with what each may do, so nobody has to guess what a word opens. */
export function RoleChoice({ value, onChange }: { value: Role; onChange: (role: Role) => void }) {
  const { t } = useDash();
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium">{t.team.role}</legend>
      <div className="space-y-2">
        {ROLES.map((role) => (
          <label
            key={role}
            className={cn(
              'flex cursor-pointer gap-3 rounded-xl border p-3 transition-colors',
              role === value ? 'border-primary bg-primary/5' : 'border-line hover:bg-ink/5',
            )}
          >
            <input
              type="radio"
              name="role"
              checked={role === value}
              onChange={() => onChange(role)}
              className="mt-1 h-4 w-4 shrink-0 accent-[rgb(var(--primary))]"
            />
            <span>
              <span className="block text-sm font-medium">{t.team.roles[role]}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-muted">{t.team.roleHints[role]}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
