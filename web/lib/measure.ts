/** The things worth counting on the way to a booking. The same list is checked by the API (`modules/measure`). */
export type MeasuredEvent = 'view' | 'book_open' | 'trip_ask' | 'whatsapp' | 'request_sent' | 'audio_play';

/** A browser that asks not to be tracked is not counted, though a count here names nobody. */
const optedOut = (): boolean => {
  const { doNotTrack, webdriver } = navigator;
  const globalPrivacyControl = (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl;
  return doNotTrack === '1' || Boolean(globalPrivacyControl) || webdriver;
};

/** Adds one to today's count of an event on this page. No cookie, no id, and it never delays or breaks anything. */
export const measure = (event: MeasuredEvent, path = window.location.pathname): void => {
  try {
    if (optedOut()) return;
    const body = JSON.stringify({ event, path: decodeURI(path) });
    if (!navigator.sendBeacon('/api/events', body))
      void fetch('/api/events', { method: 'POST', body, keepalive: true }).catch(() => undefined);
  } catch {
    // Counting is best effort.
  }
};
