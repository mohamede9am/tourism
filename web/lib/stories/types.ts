import type { SectionCode } from '@siyaha/seo-core';

export interface StoryStep {
  readonly title: string;
  readonly text: string;
  /** Up to three short facts shown as chips, each with the colour of the thing it names. */
  readonly chips?: readonly { readonly colour: string; readonly label: string; readonly note: string }[];
}

export interface StoryText {
  readonly name: string;
  readonly skip: string;
  readonly metre: string;
  /** Words written inside the drawing, in the order the scene asks for them. */
  readonly labels: readonly string[];
  readonly steps: readonly StoryStep[];
}

export type StoryTexts = Partial<Record<SectionCode, StoryText>>;
