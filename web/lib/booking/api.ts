/** The booking calls, as the browser makes them. Everything goes through the site's own `/api/shop` address. */
export type DayState = 'available' | 'last' | 'full' | 'closed' | 'too_late' | 'past';

export interface DayView {
  readonly date: string;
  readonly state: DayState;
  /** The whole party's price on this day, in US cents. Only on a day that can be booked. */
  readonly totalMinor?: number;
  /** The same for each level of the tour, by its id. Absent when the tour is sold one way. */
  readonly byLevel?: Readonly<Record<string, number>>;
  readonly tag?: { readonly en: string; readonly ar: string };
}

export interface Availability {
  readonly bookable: boolean;
  /** False when the party is larger than online booking takes. */
  readonly fits?: boolean;
  readonly maxPartySize?: number;
  readonly startTime?: string;
  readonly childPercent?: number;
  readonly extras?: readonly ExtraOffer[];
  readonly levels?: readonly LevelOffer[];
  readonly lastDay?: string;
  readonly days?: readonly DayView[];
  readonly suggestions?: { readonly earliest?: string; readonly cheapest?: string };
}

/** A way to take the tour. Each one costs every person this much more than the price list. */
export interface LevelOffer {
  readonly id: string;
  readonly en: string;
  readonly ar: string;
  readonly includesEn: readonly string[];
  readonly includesAr: readonly string[];
  readonly addPerPersonMinor: number;
  readonly suggested: boolean;
}

/** Something a visitor can add while booking, as the team priced it. */
export interface ExtraOffer {
  readonly id: string;
  readonly en: string;
  readonly ar: string;
  readonly priceMinor: number;
  readonly per: 'person' | 'party';
}

/** An extra as it is charged to this party. */
export interface ChargedExtra {
  readonly id: string;
  readonly en: string;
  readonly ar: string;
  readonly totalMinor: number;
}

/** A price in its parts, in US cents. `totalMinor` is what is paid. */
export interface Quote {
  readonly tourMinor: number;
  readonly extras: readonly ChargedExtra[];
  readonly discountMinor: number;
  readonly code?: string;
  readonly totalMinor: number;
}

/** A tour that can be booked, judged for one date. */
export interface TourOnDay {
  readonly tourRef: string;
  readonly startTime: string;
  readonly state: DayState;
  readonly totalMinor?: number;
}

export type ProviderId = 'stripe' | 'kashier';
export interface ProviderOption {
  readonly id: ProviderId;
  readonly chargeCurrency: 'USD' | 'EGP';
}

export interface Party {
  readonly adults: number;
  readonly children: number;
}

export interface CheckoutOrder extends Party {
  readonly tourRef: string;
  readonly date: string;
  readonly section: string;
  readonly provider: ProviderId;
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly whatsapp: boolean;
  readonly guideLanguage?: string;
  readonly pickup?: string;
  readonly notes?: string;
  readonly extras?: readonly string[];
  readonly level?: string;
  readonly code?: string;
  readonly expectedTotalMinor: number;
}

export interface BookingView extends Party {
  readonly reference: string;
  readonly status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  readonly paymentStatus: 'unpaid' | 'paid' | 'refunded';
  readonly tourRef: string;
  readonly title: string;
  readonly date: string;
  readonly startTime: string | null;
  readonly totalMinor: number | null;
  readonly extras: readonly ChargedExtra[];
  readonly level: { readonly en: string; readonly ar: string } | null;
  readonly discountMinor: number;
  readonly name: string;
  readonly section: string;
  readonly guideLanguage: string | null;
  readonly pickup: string | null;
  readonly reviewable: boolean;
}

/** A refusal with the API's own code, which the page turns into words. */
export class ShopError extends Error {
  constructor(readonly code: string) {
    super(code);
  }
}

const call = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(`/api/shop/${path}`, init).catch(() => null);
  if (!response) throw new ShopError('shop_offline');
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) throw new ShopError((data as { error?: { code?: string } } | null)?.error?.code ?? 'failed');
  return data as T;
};

const post = (body: unknown): RequestInit => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

export const getAvailability = (
  tourRef: string,
  query: Party & { from: string; count: number },
): Promise<Availability> =>
  call(
    `availability/${tourRef}?${new URLSearchParams(Object.entries(query).map(([key, value]) => [key, String(value)]))}`,
  );

export const getQuote = (
  order: Pick<CheckoutOrder, 'tourRef' | 'date' | 'adults' | 'children' | 'extras' | 'level' | 'code'>,
): Promise<Quote> => call('checkout/quote', post(order));

export const getToursOn = async (date: string, adults: number): Promise<readonly TourOnDay[]> =>
  (await call<{ items: TourOnDay[] }>(`availability/on/${date}?adults=${adults}`)).items;

export interface CheckoutOptions {
  readonly providers: readonly ProviderOption[];
  /** Messages about a booking can go to WhatsApp, so the form may offer it. */
  readonly whatsapp: boolean;
}

export const getCheckoutOptions = (): Promise<CheckoutOptions> => call('checkout/providers');

export const startCheckout = (order: CheckoutOrder): Promise<{ reference: string; token: string; url: string }> =>
  call('checkout', post(order));

export const getBooking = (reference: string, token: string): Promise<BookingView> =>
  call(`bookings/${reference}?t=${encodeURIComponent(token)}`);

export const sendReview = (review: Record<string, unknown>): Promise<{ status: string }> =>
  call('reviews', post(review));
