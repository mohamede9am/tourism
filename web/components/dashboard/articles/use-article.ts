'use client';

import { checkArticle, type SectionCode } from '@siyaha/seo-core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import { fromDraft, toDraft, type DraftText } from '@/lib/dashboard/content/draft';
import type { ArticleDetail, ArticleStatus, SavedArticle, SavedText } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { toastError } from '../ui/error-toast';
import type { SharedFields } from './article-settings';

export type DraftTexts = Partial<Record<SectionCode, DraftText>>;
export interface ArticleDraft {
  readonly shared: SharedFields;
  readonly texts: DraftTexts;
}

const mapTexts = <A, B>(texts: Partial<Record<SectionCode, A>>, change: (text: A) => B) =>
  Object.fromEntries(Object.entries(texts).map(([section, text]) => [section, change(text as A)])) as Partial<
    Record<SectionCode, B>
  >;

const read = ({ id: _id, ref: _ref, status: _status, texts, ...rest }: SavedArticle): ArticleDraft => {
  void [_id, _ref, _status];
  const { kind, topicIds, attractionIds, primaryTourId, author, series, photos, reviewAt } = rest;
  const shared = { kind, topicIds, attractionIds, primaryTourId, photos, reviewAt };
  return {
    shared: { ...shared, ...(author ? { author } : {}), ...(series ? { series } : {}) },
    texts: mapTexts<SavedText, DraftText>(texts, toDraft),
  };
};
const toBody = ({ shared, texts }: ArticleDraft) => ({
  ...shared,
  author: shared.author ?? '',
  texts: mapTexts<DraftText, SavedText>(texts, fromDraft),
});

/** Asks before the page is left with work that was not saved. */
const useLeaveGuard = (unsaved: boolean): void => {
  useEffect(() => {
    if (!unsaved) return undefined;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [unsaved]);
};

/**
 * One article open for writing: the saved version, the draft on screen and what is wrong with it. A saved version
 * that changes elsewhere (a finished translation) is taken in only while nothing here is unsaved.
 */
export const useArticle = (id: string) => {
  const { t } = useDash();
  const client = useQueryClient();
  const detail = useQuery({ queryKey: ['articles', id], queryFn: () => api<ArticleDetail>(`/content/articles/${id}`) });
  const [draft, setDraft] = useState<ArticleDraft | null>(null);
  const [unsaved, setUnsaved] = useState(false);
  const clean = useRef(true);
  clean.current = !unsaved;
  useEffect(() => {
    if (detail.data && clean.current) setDraft(read(detail.data.article));
  }, [detail.data]);
  useLeaveGuard(unsaved);

  const save = useMutation({
    mutationFn: (status: ArticleStatus | undefined) =>
      api<ArticleDetail>(`/content/articles/${id}`, {
        method: 'PATCH',
        body: { ...(draft ? toBody(draft) : {}), ...(status ? { status } : {}) },
      }),
    onSuccess: async (saved) => {
      setUnsaved(false);
      clean.current = true;
      client.setQueryData(['articles', id], saved);
      await client.invalidateQueries({ queryKey: ['articles'], refetchType: 'none' });
      await client.invalidateQueries({ queryKey: ['publishing'] });
      toast.success(t.common.saved);
    },
    onError: (error) =>
      toastError(
        error,
        { slug_taken: t.content.slugTaken, invalid_input: t.content.invalid, article_not_ready: t.content.notReady },
        t.common.failed,
      ),
  });
  const issues = useMemo(
    () =>
      draft ? checkArticle({ ...draft.shared, texts: mapTexts<DraftText, SavedText>(draft.texts, fromDraft) }) : [],
    [draft],
  );
  const change = (next: ArticleDraft) => {
    setUnsaved(true);
    setDraft(next);
  };
  return { detail, draft, change, unsaved, save, issues };
};
