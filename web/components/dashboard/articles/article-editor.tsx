'use client';

import type { ArticleIssue, SectionCode } from '@siyaha/seo-core';
import { ArrowLeft, ArrowRight, Languages, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { EMPTY_TEXT, emptySection, type DraftText } from '@/lib/dashboard/content/draft';
import { fill } from '@/lib/dashboard/content/i18n';
import type { ArticleStatus, EditorOptions, SavedArticle } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Badge, Chips, EmptyState, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { ArticleSettings } from './article-settings';
import { HeadFields } from './head-fields';
import { IssuesPanel } from './issues-panel';
import { PairsEditor } from './pairs-editor';
import { SectionsEditor } from './section-editor';
import { useArticle, type ArticleDraft } from './use-article';
import { useStartJob } from './use-writer';
import { WriterJobs } from './writer-jobs';

const LANGUAGES: readonly SectionCode[] = ['ar', 'en'];
const TONES = { draft: 'gold', published: 'primary', archived: 'muted' } as const;

interface BarProps {
  readonly article: SavedArticle;
  readonly unsaved: boolean;
  readonly blocked: boolean;
  readonly saving: boolean;
  readonly onSave: (status?: ArticleStatus) => void;
}

/** Where the article stands and what can be done with it next. It stays in view while the article scrolls. */
function StatusBar({ article, unsaved, blocked, saving, onSave }: BarProps) {
  const { t, dir } = useDash();
  const Back = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const { status } = article;
  const leave = (event: { preventDefault: () => void }) => {
    if (unsaved && !window.confirm(t.editor.leave)) event.preventDefault();
  };
  return (
    <div className="sticky top-16 z-20 -mx-4 mb-6 flex flex-wrap items-center gap-2 border-b border-line bg-canvas/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
      <Link
        href="/dashboard/content"
        onClick={leave}
        className="inline-flex h-10 items-center gap-2 rounded-lg px-2 text-sm text-muted hover:text-ink"
      >
        <Back size={18} aria-hidden="true" />
        <span className="max-sm:sr-only">{t.editor.back}</span>
      </Link>
      <Badge tone={TONES[status]}>{t.content.statuses[status]}</Badge>
      <span className="flex-1 text-sm text-muted" aria-live="polite">
        {unsaved ? t.editor.unsaved : ''}
      </span>
      {status === 'draft' && (
        <Button variant="outline" disabled={saving || blocked} onClick={() => onSave('published')}>
          {t.editor.publish}
        </Button>
      )}
      {status === 'published' && (
        <Button variant="quiet" disabled={saving} onClick={() => onSave('draft')}>
          {t.editor.unpublish}
        </Button>
      )}
      <Button variant="quiet" disabled={saving} onClick={() => onSave(status === 'archived' ? 'draft' : 'archived')}>
        {status === 'archived' ? t.editor.restore : t.editor.archive}
      </Button>
      <Button disabled={saving || !unsaved} onClick={() => onSave()}>
        {saving ? t.common.saving : t.editor.saveDraft}
      </Button>
    </div>
  );
}

interface TextProps {
  readonly text: DraftText;
  readonly section: SectionCode;
  readonly draft: ArticleDraft;
  readonly links: NonNullable<EditorOptions['links']['en']>;
  readonly onChange: (text: DraftText) => void;
}

function TextEditor({ text, section, draft, links, onChange }: TextProps) {
  const { t } = useDash();
  return (
    <div className="space-y-10" dir={section === 'ar' ? 'rtl' : 'ltr'}>
      <HeadFields draft={text} section={section} kind={draft.shared.kind} onChange={onChange} />
      <SectionsEditor sections={text.sections} links={links} onChange={(sections) => onChange({ ...text, sections })} />
      <PairsEditor
        title={t.editor.sources}
        add={t.editor.addSource}
        items={text.sources}
        empty={{ label: '', url: '' }}
        first={{ key: 'label', label: t.editor.sourceLabel }}
        second={{ key: 'url', label: t.editor.sourceUrl, kind: 'url' }}
        onChange={(sources) => onChange({ ...text, sources })}
      />
      <PairsEditor
        title={t.editor.faq}
        add={t.editor.addQuestion}
        items={text.faq}
        empty={{ question: '', answer: '' }}
        first={{ key: 'question', label: t.editor.question }}
        second={{ key: 'answer', label: t.editor.answerText, kind: 'text' }}
        onChange={(faq) => onChange({ ...text, faq })}
      />
    </div>
  );
}

/** A language with nothing in it yet: start it by hand, or have the written one translated into it. */
function UnwrittenLanguage(props: { id: string; from: SectionCode | undefined; to: SectionCode; onStart: () => void }) {
  const { t } = useDash();
  const translate = useStartJob(t.writer.translating);
  return (
    <EmptyState
      icon={Languages}
      title={t.editor.notWritten}
      hint={t.writer.intro}
      action={
        <div className="flex flex-wrap justify-center gap-2">
          {props.from && (
            <Button
              disabled={translate.isPending}
              onClick={() =>
                translate.mutate({ type: 'translate', articleId: props.id, from: props.from, to: props.to })
              }
            >
              {fill(t.editor.translateTo, { language: t.content.sections[props.to] })}
            </Button>
          )}
          <Button variant="outline" onClick={props.onStart}>
            {t.editor.writeEmpty}
          </Button>
        </div>
      }
    />
  );
}

const inSection = (issues: readonly ArticleIssue[], section: SectionCode) =>
  issues.filter((issue) => !issue.section || issue.section === section);

interface LanguagePaneProps {
  readonly article: SavedArticle;
  readonly draft: ArticleDraft;
  readonly section: SectionCode;
  readonly options: EditorOptions;
  readonly onChange: (draft: ArticleDraft) => void;
}

/** One language of the article: its text, or the two ways to start it. */
function LanguagePane({ article, draft, section, options, onChange }: LanguagePaneProps) {
  const { t } = useDash();
  const text = draft.texts[section];
  const other = LANGUAGES.find((code) => code !== section && article.texts[code]);
  const setText = (next: DraftText) => onChange({ ...draft, texts: { ...draft.texts, [section]: next } });
  const drop = () => {
    const { [section]: _dropped, ...texts } = draft.texts;
    void _dropped;
    onChange({ ...draft, texts });
  };
  if (!text)
    return (
      <UnwrittenLanguage
        id={article.id}
        from={other}
        to={section}
        onStart={() => setText({ ...EMPTY_TEXT, sections: [emptySection()] })}
      />
    );
  return (
    <>
      <TextEditor text={text} section={section} draft={draft} links={options.links[section] ?? []} onChange={setText} />
      {Object.keys(draft.texts).length > 1 && (
        <Button variant="quiet" size="sm" className="mt-8 hover:text-danger" onClick={drop}>
          <Trash2 size={16} aria-hidden="true" />
          {t.editor.removeLanguage}
        </Button>
      )}
    </>
  );
}

type Tab = SectionCode | 'settings';

export function ArticleEditor({ id, options }: { id: string; options: EditorOptions }) {
  const { t, locale } = useDash();
  const { detail, draft, change, unsaved, save, issues } = useArticle(id);
  const [tab, setTab] = useState<Tab>(locale);
  if (!detail.data || !draft)
    return <QueryState query={detail} isEmpty={false} loading={<Skeleton className="h-96" />} empty={null} />;

  const { article, holders } = detail.data;
  const section = tab === 'settings' ? locale : tab;
  const tabs = LANGUAGES.map((code) => ({ value: code as Tab, label: t.content.sections[code] }));
  return (
    <>
      <StatusBar
        article={article}
        unsaved={unsaved}
        blocked={issues.some((issue) => issue.level === 'error')}
        saving={save.isPending}
        onSave={(status) => save.mutate(status)}
      />
      <WriterJobs />
      <div className="mb-6">
        <Chips<Tab>
          label={t.editor.tabs.text}
          value={tab}
          onChange={setTab}
          options={[...tabs, { value: 'settings', label: t.editor.tabs.settings }]}
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="min-w-0">
          {tab === 'settings' ? (
            <ArticleSettings
              value={draft.shared}
              options={options}
              onChange={(shared) => change({ ...draft, shared })}
            />
          ) : (
            <LanguagePane article={article} draft={draft} section={tab} options={options} onChange={change} />
          )}
        </div>
        <IssuesPanel issues={inSection(issues, section)} holder={holders[section]?.title} />
      </div>
      <p className="mt-8 text-sm text-muted">{t.editor.readyNote}</p>
    </>
  );
}
