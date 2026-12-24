'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { fill } from '@/lib/dashboard/content/i18n';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Input } from '../ui/field';

/** The one time a link is shown. The secret is after `#`, so it never reaches a server's log. */
export function LinkCard({ name, secret }: { name: string; secret: string }) {
  const { t } = useDash();
  const [copied, setCopied] = useState(false);
  const link = `${window.location.origin}/dashboard/join#${secret}`;
  const copy = async () => {
    await navigator.clipboard.writeText(link).catch(() => undefined);
    setCopied(true);
  };
  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed">{fill(t.team.linkHint, { name })}</p>
      <Input readOnly dir="ltr" value={link} aria-label={t.team.linkTitle} onFocus={(event) => event.target.select()} />
      <Button className="w-full" onClick={() => void copy()}>
        {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        {copied ? t.team.copied : t.team.copy}
      </Button>
    </div>
  );
}
