import type { HenaTemplate } from './hena.client';
import { LANGUAGES, KINDS, type Kind, type Language } from './messaging.types';
import { TEMPLATE_TEXTS, blanksOf } from './templates';

/** Whether a template in Hena can carry our message: there, approved, and with the same blanks in its body. */
export type TemplateState = 'ready' | 'missing' | 'not_approved' | 'other_blanks';

export interface TemplateView {
  readonly kind: Kind;
  readonly language: Language;
  readonly text: string;
  readonly state: TemplateState | null;
}

const speaks = ({ language }: HenaTemplate, wanted: Language): boolean =>
  language === wanted || language.startsWith(`${wanted}_`);

const fits = ({ parameters }: HenaTemplate, kind: Kind, language: Language): boolean =>
  parameters.sendable_by_api &&
  parameters.values.length === blanksOf(TEMPLATE_TEXTS[kind][language]) &&
  parameters.values.every((value) => value === 'body');

const lookAt = (
  all: readonly HenaTemplate[],
  kind: Kind,
  language: Language,
): { readonly state: TemplateState; readonly id: string | null } => {
  const named = all.filter((item) => item.name === kind && speaks(item, language));
  if (named.length === 0) return { state: 'missing', id: null };
  const approved = named.filter(({ status }) => status === 'APPROVED');
  if (approved.length === 0) return { state: 'not_approved', id: null };
  const ready = approved.find((item) => fits(item, kind, language));
  return ready ? { state: 'ready', id: ready.id } : { state: 'other_blanks', id: null };
};

export const templateIdFor = (all: readonly HenaTemplate[], kind: Kind, language: Language): string | null =>
  lookAt(all, kind, language).id;

/** Every template with its words and how it stands in Hena; with no list from Hena, the words alone. */
export const templateViews = (all: readonly HenaTemplate[] | null): TemplateView[] =>
  KINDS.flatMap((kind) =>
    LANGUAGES.map((language) => ({
      kind,
      language,
      text: TEMPLATE_TEXTS[kind][language],
      state: all && lookAt(all, kind, language).state,
    })),
  );
