'use client';

import { useForm, type UseFormReturn } from 'react-hook-form';
import { COLOR_KEYS, DEFAULT_SETTINGS, type SiteSettings } from '@/lib/settings';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Field, Input } from '../ui/field';
import { ContrastList, ThemePreview, readable, validColors } from './theme-preview';

interface Props {
  readonly initial: SiteSettings;
  readonly saving: boolean;
  readonly onSave: (settings: SiteSettings) => void;
}

function Card({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-5">
      <h2 className="font-semibold">{title}</h2>
      {hint && <p className="mt-1 max-w-prose text-sm text-muted">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

type Form = UseFormReturn<SiteSettings>;

/** The seven colours with a live preview and the contrast of every pair the site uses. */
function IdentityCard({ form }: { form: Form }) {
  const { t, locale } = useDash();
  const { register, watch } = form;
  const colors = watch('colors');
  const valid = validColors(colors);
  return (
    <Card title={t.settings.identity} hint={t.settings.identityHint}>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          {COLOR_KEYS.map((key) => (
            <Field key={key} label={t.settings.colors[key]}>
              <span className="flex items-center gap-2">
                <input
                  type="color"
                  aria-label={t.settings.colors[key]}
                  className="h-10 w-12 shrink-0 cursor-pointer rounded-lg border border-line bg-surface p-1"
                  {...register(`colors.${key}`)}
                />
                <bdi dir="ltr" className="text-sm text-muted">
                  {colors[key]}
                </bdi>
              </span>
            </Field>
          ))}
        </div>
        <div>
          <ThemePreview
            colors={valid ? colors : DEFAULT_SETTINGS.colors}
            brand={watch(locale === 'ar' ? 'brandNameAr' : 'brandName')}
          />
          {valid && <ContrastList colors={colors} />}
          {!(valid && readable(colors)) && (
            <p role="alert" className="mt-3 text-sm text-danger">
              {t.settings.lowContrast}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}

/** How visitors reach the team, and the optional licence line for the footer. */
function ContactCard({ form }: { form: Form }) {
  const { t } = useDash();
  const { register, formState } = form;
  return (
    <Card title={t.settings.contact} hint={t.settings.contactHint}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.settings.whatsapp} error={formState.errors.whatsappNumber?.message}>
          <Input
            dir="ltr"
            inputMode="tel"
            placeholder="201000000000"
            {...register('whatsappNumber', {
              validate: (value) => /^\D*(\d\D*){8,15}$/.test(value) || value.trim() === '' || t.settings.badNumber,
            })}
          />
        </Field>
        <Field label={t.settings.email} error={formState.errors.contactEmail?.message}>
          <Input
            dir="ltr"
            type="email"
            {...register('contactEmail', {
              validate: (value) => value === '' || /^\S+@\S+\.\S+$/.test(value) || t.settings.badEmail,
            })}
          />
        </Field>
        <Field label={t.settings.legalLine}>
          <Input dir="ltr" maxLength={160} {...register('legalLine')} />
        </Field>
        <Field label={t.settings.legalLineAr}>
          <Input dir="rtl" maxLength={160} {...register('legalLineAr')} />
        </Field>
      </div>
    </Card>
  );
}

/** Names, colours and contact in one form. The colours are held back from saving until every pair is readable. */
export function SettingsForm({ initial, saving, onSave }: Props) {
  const { t } = useDash();
  const form = useForm<SiteSettings>({ defaultValues: initial });
  const { register, handleSubmit, watch, reset, formState } = form;
  const colors = watch('colors');
  const usable = validColors(colors) && readable(colors);
  const required = { required: t.settings.required, maxLength: 40 };

  return (
    <form onSubmit={handleSubmit(onSave)} className="grid gap-5" noValidate>
      <Card title={t.settings.brand} hint={t.settings.brandHint}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.settings.brandName} error={formState.errors.brandName?.message}>
            <Input dir="ltr" {...register('brandName', required)} />
          </Field>
          <Field label={t.settings.brandNameAr} error={formState.errors.brandNameAr?.message}>
            <Input dir="rtl" {...register('brandNameAr', required)} />
          </Field>
        </div>
      </Card>

      <IdentityCard form={form} />

      <ContactCard form={form} />

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={saving || !usable}>
          {saving ? t.common.saving : t.common.save}
        </Button>
        <Button variant="outline" onClick={() => reset({ ...watch(), colors: DEFAULT_SETTINGS.colors })}>
          {t.settings.resetColors}
        </Button>
        <p className="text-sm text-muted">{t.settings.afterSave}</p>
      </div>
    </form>
  );
}
