'use client';

import { useState, type FormEvent } from 'react';
import type { Coupon, CouponBody } from '@/lib/dashboard/selling/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Checkbox, Field, Input, Select } from '../ui/field';

interface CouponFormProps {
  readonly coupon: Coupon | null;
  readonly busy: boolean;
  readonly onSave: (body: CouponBody) => void;
}

const read = (form: FormData, name: string): string => String(form.get(name) ?? '').trim();

/** An amount is typed in dollars and kept in cents; a percentage is kept as typed. */
const UNIT = { percent: 1, amount: 100 } as const;

const details = (form: FormData, kind: Coupon['kind']): Omit<CouponBody, 'code' | 'tourRefs'> => {
  const [endsOn, maxUses] = [read(form, 'endsOn'), read(form, 'maxUses')];
  return {
    source: read(form, 'source'),
    kind,
    value: Math.round(Number(read(form, 'value')) * UNIT[kind]),
    ...(endsOn ? { endsOn } : {}),
    ...(maxUses ? { maxUses: Number(maxUses) } : {}),
    active: form.get('active') === 'on',
  };
};

/** What the form opens with: the code being changed, or a new one at ten per cent. */
const startOf = (coupon: Coupon | null): Partial<CouponBody> => coupon ?? { kind: 'percent', active: true };

export function CouponForm({ coupon, busy, onSave }: CouponFormProps) {
  const { t } = useDash();
  const start = startOf(coupon);
  const [kind, setKind] = useState<Coupon['kind']>(start.kind ?? 'percent');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const code = coupon?.code ?? read(form, 'code').toUpperCase();
    onSave({ ...details(form, kind), code, tourRefs: coupon?.tourRefs ?? [] });
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      {!coupon && (
        <Field label={t.coupons.code} hint={t.coupons.codeHint}>
          <Input name="code" dir="ltr" required pattern="[A-Za-z0-9]{3,24}" maxLength={24} className="uppercase" />
        </Field>
      )}
      <Field label={t.coupons.source} hint={t.coupons.sourceHint}>
        <Input name="source" required minLength={2} maxLength={80} defaultValue={start.source} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label={t.coupons.kind}>
          <Select value={kind} onChange={(event) => setKind(event.target.value as Coupon['kind'])}>
            <option value="percent">{t.coupons.kinds.percent}</option>
            <option value="amount">{t.coupons.kinds.amount}</option>
          </Select>
        </Field>
        <Field label={t.coupons.value}>
          <Input
            key={kind}
            name="value"
            type="number"
            dir="ltr"
            required
            min={1}
            max={kind === 'percent' ? 90 : 10000}
            defaultValue={start.kind === kind && start.value ? start.value / UNIT[kind] : 10}
          />
        </Field>
        <Field label={t.coupons.endsOn}>
          <Input name="endsOn" type="date" defaultValue={start.endsOn} />
        </Field>
        <Field label={t.coupons.maxUses}>
          <Input name="maxUses" type="number" dir="ltr" min={1} max={100000} defaultValue={start.maxUses} />
        </Field>
      </div>
      <Checkbox name="active" label={t.coupons.active} defaultChecked={start.active} />
      <Button type="submit" className="w-full" disabled={busy}>
        {t.common.save}
      </Button>
    </form>
  );
}
