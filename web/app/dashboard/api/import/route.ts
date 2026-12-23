import { NextResponse } from 'next/server';
import { importItems } from '@/lib/dashboard/content/import';
import { apiBase, sessionToken } from '@/lib/dashboard/session';

/**
 * Copies what the site ships with into the catalogue. What is already there is left exactly as it is, so pressing
 * twice, or after editing, changes nothing.
 */
export async function POST(): Promise<Response> {
  const token = await sessionToken();
  if (!token) return NextResponse.json({ error: { code: 'unauthorized' } }, { status: 401 });
  let created = 0;
  let skipped = 0;
  for (const item of importItems()) {
    const response = await fetch(`${apiBase()}/api/admin/${item.path}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(item.body),
      cache: 'no-store',
    }).catch(() => null);
    if (response?.status === 201) created += 1;
    else if (response?.status === 409) skipped += 1;
    else return NextResponse.json({ created, skipped, stoppedAt: item.name });
  }
  return NextResponse.json({ created, skipped });
}
