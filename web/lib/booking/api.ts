/** The booking calls, as the browser makes them. Everything goes through the site's own `/api/shop` address. */
export type DayState = 'available' | 'last' | 'full' | 'closed' | 'too_late' | 'past';

export interface DayView {
  readonly date: string;
  readonly state: DayState;
  /** The whole party's price on this day, in US cents. Only on a day that can be booked. */
  readonly totalMinor?: number;
  readonly tag?: { readonly en: string; readonly ar: string };
}

export interface Availability {
  readonly bookable: boolean;
  /** False when the party is larger than online booking takes. */
  readonly fits?: boolean;
  readonly maxPartySize?: number;
  readonly startTime?: string;
  readonly childPercent?: number;
  readonly lastDay?: string;
  readonly days?: readonly DayView[];
  readonly suggestions?: { readonly earliest?: string; readonly cheapest?: string };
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
  readonly guideLanguage?: string;
  readonly pickup?: string;
  readonly notes?: string;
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

export const getProviders = async (): Promise<readonly ProviderOption[]> =>
  (await call<{ providers: ProviderOption[] }>('checkout/providers')).providers;

export const startCheckout = (order: CheckoutOrder): Promise<{ reference: string; token: string; url: string }> =>
  call('checkout', post(order));

export const getBooking = (reference: string, token: string): Promise<BookingView> =>
  call(`bookings/${reference}?t=${encodeURIComponent(token)}`);

export const sendReview = (review: Record<string, unknown>): Promise<{ status: string }> =>
  call('reviews', post(review));
