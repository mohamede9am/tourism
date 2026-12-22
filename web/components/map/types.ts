export interface MapPoint {
  readonly id: string;
  readonly label: string;
  readonly latitude: number;
  readonly longitude: number;
  /** Shown inside the pin. Route maps number their stops; place maps leave it out. */
  readonly badge?: string;
  /** Where the pin's popup links to. */
  readonly href?: string;
}

export interface MapOptions {
  readonly points: readonly MapPoint[];
  /** Join the points in order with a line, for a tour route. */
  readonly line: boolean;
  readonly tiles: { readonly url: string; readonly attribution: string };
  readonly linkLabel: string;
}
