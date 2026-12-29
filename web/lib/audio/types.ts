import type { SectionCode } from '@siyaha/seo-core';

/** A sentence is heard and read together: it is the unit of the recording, the subtitle and the transcript. */
export interface AudioLine {
  readonly text: string;
  /**
   * What the voice says instead: numbers and dates in words. Arabic is written in the standard language and told in
   * Egyptian, as a guide would, so there every sentence has one. Both must state the same facts.
   */
  readonly say?: string;
  /** While this is said, the finished picture runs back to its first scene. */
  readonly rewind?: true;
}

export interface AudioChapter {
  readonly title: string;
  readonly lines: readonly AudioLine[];
}

export interface AudioText {
  readonly slug: string;
  readonly title: string;
  /** The place, as a stop is listed. */
  readonly name: string;
  readonly description: string;
  /** Where to stand before pressing play. */
  readonly stand: string;
  readonly chapters: readonly AudioChapter[];
}

/**
 * One place, heard while standing in front of it. Every fact in it is one the articles it names already give with a
 * source, and a test holds it to that.
 */
export interface AudioStop {
  readonly id: string;
  readonly attractionIds: readonly string[];
  /** The articles its facts come from. */
  readonly articleIds: readonly string[];
  /** The article whose drawn story moves with the voice: one chapter for each of its scenes. */
  readonly story: string;
  readonly primaryTourId: string;
  readonly updatedAt: string;
  readonly t: Partial<Record<SectionCode, AudioText>>;
}

/** What the recording script measured: when each sentence starts, chapter by chapter, in seconds. */
export interface Recording {
  readonly src: string;
  readonly seconds: number;
  readonly starts: readonly (readonly number[])[];
}
