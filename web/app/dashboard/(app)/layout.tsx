import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { MeProvider } from '@/components/dashboard/me';
import { Shell } from '@/components/dashboard/shell';
import { currentUser } from '@/lib/dashboard/session';

/** Every screen under here needs a session. Without one the visitor goes to the sign-in page. */
export default async function DashboardAppLayout({ children }: { children: ReactNode }) {
  const me = await currentUser();
  if (!me) redirect('/dashboard/login');
  return (
    <MeProvider me={me}>
      <Shell>
        <div id="main">{children}</div>
      </Shell>
    </MeProvider>
  );
}
