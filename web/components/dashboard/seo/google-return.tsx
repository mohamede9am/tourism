'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import { useDash } from '../providers';
import { toastError } from '../ui/error-toast';

/**
 * Where Google sends the owner back. The one-time code is read from the address, taken out of the address at once,
 * and handed to the API with the owner's own session.
 */
export function GoogleReturn() {
  const { t } = useDash();
  const router = useRouter();
  const client = useQueryClient();
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    const params = new URLSearchParams(window.location.search);
    window.history.replaceState(null, '', window.location.pathname);
    const [state, code] = [params.get('state') ?? '', params.get('code') ?? ''];
    const finish = async () => {
      try {
        // Google sends `error` instead of a code when the owner pressed Cancel: nothing to hand over.
        if (code) {
          await api('/seo/google/finish', { method: 'POST', body: { state, code } });
          await client.invalidateQueries({ queryKey: ['seo'] });
          toast.success(t.seo.connected);
        }
      } catch (error) {
        toastError(error, t.seo.errors, t.seo.errors.google_failed);
      }
      router.replace('/dashboard/seo');
    };
    void finish();
  }, [client, router, t]);
  return (
    <main id="main" className="grid min-h-dvh place-items-center p-6">
      <p aria-live="polite">{t.seo.finishing}</p>
    </main>
  );
}
