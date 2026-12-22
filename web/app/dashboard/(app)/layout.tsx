import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { Shell } from '@/components/dashboard/shell';
import { sessionToken } from '@/lib/dashboard/session';

/** Every screen under here needs a session. Without one the visitor goes to the sign-in page. */
export default async function DashboardAppLayout({ children }: { children: ReactNode }) {
  if (!(await sessionToken())) redirect('/dashboard/login');
  return (
    <Shell>
      <div id="main">{children}</div>
    </Shell>
  );
}
