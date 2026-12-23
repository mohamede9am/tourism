'use client';

import { slugify, type SectionCode } from '@siyaha/seo-core';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { api } from '@/lib/dashboard/api';
import type { ArticleDetail, ArticleKind } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { toastError } from '../ui/error-toast';
import { Field, Input, Select } from '../ui/field';

const LANGUAGES: readonly SectionCode[] = ['ar', 'en'];

/** The few things an article cannot start without. Everything else is written in the editor. */
export function NewArticle({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, locale } = useDash();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [ref, setRef] = useState('');
  const [kind, setKind] = useState<ArticleKind>('history');
  const [section, setSection] = useState<SectionCode>(locale);
  const create = useMutation({
    mutationFn: () =>
      api<ArticleDetail>('/content/articles', {
        method: 'POST',
        body: { ref, kind, texts: { [section]: { title: title.trim(), slug: slugify(title, section) } } },
      }),
    onSuccess: ({ article }) => router.push(`/dashboard/content/${article.id}`),
    onError: (error) =>
      toastError(
        error,
        { ref_taken: t.content.refTaken, slug_taken: t.content.slugTaken, invalid_input: t.content.invalid },
        t.common.failed,
      ),
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    create.mutate();
  };
  return (
    <Dialog open={open} onClose={onClose} title={t.content.new}>
      <form onSubmit={submit} className="space-y-4">
        <Field label={t.content.firstTitle}>
          <Input value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={160} />
        </Field>
        <Field label={t.content.ref}>
          <Input
            dir="ltr"
            value={ref}
            onChange={(event) => setRef(event.target.value)}
            required
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            placeholder="sultan-hassan-mosque"
          />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label={t.editor.kind}>
            <Select value={kind} onChange={(event) => setKind(event.target.value as ArticleKind)}>
              <option value="history">{t.content.kinds.history}</option>
              <option value="guide">{t.content.kinds.guide}</option>
            </Select>
          </Field>
          <Field label={t.content.language}>
            <Select value={section} onChange={(event) => setSection(event.target.value as SectionCode)}>
              {LANGUAGES.map((code) => (
                <option key={code} value={code}>
                  {t.content.sections[code]}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="quiet" onClick={onClose}>
            {t.common.cancel}
          </Button>
          <Button type="submit" disabled={create.isPending}>
            {t.content.start}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
