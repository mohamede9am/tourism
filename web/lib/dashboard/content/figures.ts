import type { Infographic } from '@/lib/content/types';

export type FigureType = Infographic['type'];
type Column =
  'label' | 'period' | 'note' | 'value' | 'title' | 'text' | 'day' | 'hours' | 'late' | 'low' | 'high' | 'lat' | 'lng';

interface FigureSpec {
  readonly columns: readonly Column[];
  readonly numbers?: readonly Column[];
  readonly optional?: readonly Column[];
  readonly unit?: true;
  readonly caption?: true;
  /** Rows a new figure starts with; the week and the year have a fixed number. */
  readonly rows: number;
  readonly fixed?: true;
}

/** How each figure type is filled in. Every type but the table is a list of rows, so one form edits them all. */
export const FIGURE_SPECS: Readonly<Record<Exclude<FigureType, 'table'>, FigureSpec>> = {
  timeline: { columns: ['label', 'period', 'note'], optional: ['note'], rows: 3 },
  steps: { columns: ['title', 'text'], rows: 3 },
  stats: { columns: ['value', 'label'], rows: 3 },
  bars: { columns: ['label', 'value'], numbers: ['value'], unit: true, rows: 3 },
  silhouettes: { columns: ['label', 'value'], numbers: ['value'], unit: true, rows: 3 },
  map: {
    columns: ['label', 'lat', 'lng', 'note'],
    numbers: ['lat', 'lng'],
    optional: ['note'],
    caption: true,
    rows: 2,
  },
  week: { columns: ['day', 'hours', 'late', 'note'], optional: ['late', 'note'], caption: true, rows: 7, fixed: true },
  months: {
    columns: ['label', 'low', 'high'],
    numbers: ['low', 'high'],
    unit: true,
    caption: true,
    rows: 12,
    fixed: true,
  },
};
export const FIGURE_TYPES: readonly FigureType[] = [...(Object.keys(FIGURE_SPECS) as FigureType[]), 'table'];

/** A figure as the form holds it: everything is text until it is saved. */
export interface FigureForm {
  readonly type: FigureType;
  readonly title: string;
  readonly unit: string;
  readonly caption: string;
  readonly rows: readonly (readonly string[])[];
  /** A map's lines, `1>2, 2>3`; a table's columns, `A | B`. */
  readonly extra: string;
}

export const emptyFigure = (type: FigureType): FigureForm => {
  const spec = type === 'table' ? { columns: ['', ''], rows: 2 } : FIGURE_SPECS[type];
  const row = spec.columns.map(() => '');
  return { type, title: '', unit: '', caption: '', extra: '', rows: Array.from({ length: spec.rows }, () => row) };
};

type Loose = Readonly<Record<string, unknown>>;
const cell = (value: unknown): string =>
  value === true ? 'x' : value === undefined || value === false ? '' : String(value);

export const toForm = (figure: Infographic): FigureForm => {
  const base = { type: figure.type, title: figure.title, ...{ unit: '', caption: '', extra: '' } };
  if (figure.type === 'table') return { ...base, extra: figure.columns.join(' | '), rows: figure.rows };
  const loose = figure as unknown as Loose;
  const items = figure.items as unknown as readonly Loose[];
  return {
    ...base,
    unit: cell(loose['unit']),
    caption: cell(loose['caption']),
    extra: figure.type === 'map' ? figure.routes.map(({ from, to }) => `${from + 1}>${to + 1}`).join(', ') : '',
    rows: items.map((item) =>
      FIGURE_SPECS[figure.type as keyof typeof FIGURE_SPECS].columns.map((name) => cell(item[name])),
    ),
  };
};

const splitCells = (line: string): string[] => line.split('|').map((part) => part.trim());

/** The lines of a map. A line that was there before keeps its own words. */
const toRoutes = (text: string, before: Infographic | undefined) =>
  text
    .split(/[,،]/)
    .map((part) => part.split('>').map((side) => Number(side.trim()) - 1))
    .filter(([from, to]) => Number.isInteger(from) && Number.isInteger(to))
    .map(([from = 0, to = 0]) => {
      const old = before?.type === 'map' ? before.routes.find((r) => r.from === from && r.to === to) : undefined;
      return { from, to, ...(old?.label ? { label: old.label } : {}) };
    });

const toItem = (spec: FigureSpec, row: readonly string[]): Loose | null => {
  const pairs = spec.columns.map((name, index) => [name, row[index]?.trim() ?? ''] as const);
  const missing = pairs.some(([name, text]) => !text && !spec.optional?.includes(name));
  const wrong = pairs.some(([name, text]) => spec.numbers?.includes(name) && !Number.isFinite(Number(text)));
  if (missing || wrong) return null;
  return Object.fromEntries(
    pairs.flatMap(([name, text]): [string, unknown][] => {
      if (!text) return [];
      if (name === 'late') return [[name, true]];
      return [[name, spec.numbers?.includes(name) ? Number(text) : text]];
    }),
  );
};

const routesFit = (routes: ReturnType<typeof toRoutes>, places: number): boolean =>
  routes.every(({ from, to }) => from !== to && Math.min(from, to) >= 0 && Math.max(from, to) < places);

type Rows = FigureForm['rows'];

const toTable = (form: FigureForm, title: string, rows: Rows): Infographic | null => {
  // The first column names the rows, so it may go without a heading; the others may not.
  const columns = splitCells(form.extra);
  const whole =
    columns.length > 1 && columns.slice(1).every(Boolean) && rows.every((row) => row.length === columns.length);
  return whole ? { type: 'table', title, columns, rows } : null;
};

/** What a figure carries besides its title and rows. */
const extrasOf = (form: FigureForm, spec: FigureSpec): Loose => ({
  ...(spec.unit ? { unit: form.unit.trim() } : {}),
  ...(spec.caption && form.caption.trim() ? { caption: form.caption.trim() } : {}),
});

/** The finished figure, or null while something in it is missing. Empty rows are left out. */
export const fromForm = (form: FigureForm, before?: Infographic): Infographic | null => {
  const title = form.title.trim();
  const rows = form.rows.filter((row) => row.some((text) => text.trim()));
  if (!title || rows.length === 0) return null;
  if (form.type === 'table') return toTable(form, title, rows);
  const spec = FIGURE_SPECS[form.type];
  const items = rows.map((row) => toItem(spec, row));
  if (items.includes(null) || (spec.fixed && items.length !== spec.rows)) return null;
  const figure = { type: form.type, title, items, ...extrasOf(form, spec) };
  if (form.type !== 'map') return figure as unknown as Infographic;
  const routes = toRoutes(form.extra, before);
  return routesFit(routes, items.length) ? ({ ...figure, routes } as unknown as Infographic) : null;
};

export const tableRows = (text: string): string[][] =>
  text
    .split('\n')
    .filter((line) => line.trim())
    .map(splitCells);
