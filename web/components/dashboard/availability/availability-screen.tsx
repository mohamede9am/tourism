'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CalendarCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { ApiError, api } from '@/lib/dashboard/api';
import type { CatalogTour, Page, TourSchedule } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Checkbox, Field, Select } from '../ui/field';
import { EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { DaysCard } from './days-card';
import { ExtrasCard } from './extras-card';
import { LevelsCard } from './levels-card';
import { PricesCard } from './prices-card';
import { RulesCard } from './rules-card';
import { TagsCard } from './tags-card';

const titleOf = (tour: CatalogTour, locale: string): string =>
  tour.texts[locale]?.title ?? Object.values(tour.texts)[0]?.title ?? tour.ref;

const filled = (lines: readonly string[]): string[] => lines.map((line) => line.trim()).filter(Boolean);

/** The schedule as the API takes it: a note or an extra with no words is left out, the rest goes as typed. */
const toBody = (schedule: TourSchedule): TourSchedule => ({
  ...schedule,
  dayTags: schedule.dayTags.filter((tag) => tag.en.trim()),
  extras: schedule.extras.filter((item) => item.en.trim()),
  levels: schedule.levels
    .filter((item) => item.en.trim())
    .map((item) => ({ ...item, includesEn: filled(item.includesEn), includesAr: filled(item.includesAr) })),
});

interface EditorProps {
  readonly tour: CatalogTour;
}

/** One tour's schedule, edited as a draft and saved in one go. The key on it starts afresh for another tour. */
function ScheduleEditor({ tour }: EditorProps) {
  const { t } = useDash();
  const client = useQueryClient();
  const saved = useQuery({
    queryKey: ['availability', tour.ref],
    queryFn: () => api<TourSchedule>(`/availability/${tour.ref}`),
  });
  const [draft, setDraft] = useState<TourSchedule | null>(null);
  useEffect(() => {
    if (saved.data) setDraft(saved.data);
  }, [saved.data]);
  const save = useMutation({
    mutationFn: (body: TourSchedule) => api<TourSchedule>(`/availability/${tour.ref}`, { method: 'PUT', body }),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['availability'] });
      await client.invalidateQueries({ queryKey: ['availability-days'] });
      toast.success(t.common.saved);
    },
    onError: (error) =>
      toast.error(
        error instanceof ApiError && error.code === 'invalid_input' ? t.availability.invalid : t.common.failed,
      ),
  });

  if (!draft) return <Skeleton className="h-96" />;
  const change = (part: Partial<TourSchedule>) => setDraft({ ...draft, ...part });
  const draftOnly = tour.status !== 'published';

  return (
    <div className="grid gap-5">
      <section className="rounded-2xl border border-line bg-surface p-5">
        <Checkbox
          label={t.availability.enabled}
          checked={draft.enabled}
          onChange={(event) => change({ enabled: event.target.checked })}
        />
        <p className="mt-1 max-w-prose text-sm text-muted">{t.availability.enabledHint}</p>
        {draftOnly && <p className="mt-2 text-sm text-gold">{t.availability.draftTour}</p>}
      </section>
      <RulesCard schedule={draft} onChange={change} />
      <PricesCard schedule={draft} onChange={change} />
      <LevelsCard schedule={draft} onChange={change} />
      <ExtrasCard schedule={draft} onChange={change} />
      <DaysCard schedule={draft} onChange={change} tourRef={tour.ref} />
      <TagsCard schedule={draft} onChange={change} />
      <div className="sticky bottom-4 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-lg">
        <Button onClick={() => save.mutate(toBody(draft))} disabled={save.isPending}>
          {save.isPending ? t.common.saving : t.common.save}
        </Button>
        <p className="text-sm text-muted">{t.availability.afterSave}</p>
      </div>
    </div>
  );
}

/** When each tour runs, how many parties a day takes, and what it costs: the rules behind the visitor's calendar. */
export function AvailabilityScreen() {
  const { t, locale } = useDash();
  const tours = useQuery({ queryKey: ['tours'], queryFn: () => api<Page<CatalogTour>>('/catalog/tours?limit=100') });
  const items = tours.data?.items ?? [];
  const [chosen, setChosen] = useState('');
  const tour = items.find((item) => item.ref === chosen) ?? items[0];

  return (
    <>
      <PageHeader title={t.availability.title} />
      {tours.isPending && <Skeleton className="h-40" />}
      {tours.isSuccess && !tour && (
        <EmptyState icon={CalendarCheck} title={t.availability.noTours} hint={t.availability.noToursHint} />
      )}
      {tour && (
        <>
          <div className="mb-5 max-w-md">
            <Field label={t.availability.tour}>
              <Select value={tour.ref} onChange={(event) => setChosen(event.target.value)}>
                {items.map((item) => (
                  <option key={item.ref} value={item.ref}>
                    {titleOf(item, locale)}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          <ScheduleEditor key={tour.ref} tour={tour} />
        </>
      )}
    </>
  );
}
