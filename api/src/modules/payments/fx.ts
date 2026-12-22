/**
 * US dollars to Egyptian pounds, for a Kashier account that can only charge in pounds. The team types the rate
 * ("50.25" pounds for one dollar); it is kept as an integer in millionths, the conversion runs on BigInt, and the
 * result is rounded up to a whole pound. Prices on the site stay in dollars whatever happens here.
 */
const MICRO = 1_000_000n;

/** "50.25" or "٥٠٫٢٥" as 50_250_000 millionths; null when it is not a rate between 1 and 10,000. */
export function parseRate(text: string): number | null {
  const clean = text
    .trim()
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace('٫', '.');
  const match = /^(\d{1,5})(?:\.(\d{1,6}))?$/.exec(clean);
  if (!match?.[1]) return null;
  const micro = Number(match[1]) * 1_000_000 + Number((match[2] ?? '').padEnd(6, '0') || '0');
  return micro >= 1_000_000 && micro <= 10_000 * 1_000_000 ? micro : null;
}

/** US cents to piasters at `egpPerUsdMicro`, rounded up to a whole pound. */
export function usdToEgpMinor(usdCents: number, egpPerUsdMicro: number): number {
  if (!Number.isSafeInteger(usdCents) || usdCents < 0) throw new Error('amount must be whole cents');
  if (!Number.isSafeInteger(egpPerUsdMicro) || egpPerUsdMicro <= 0) throw new Error('rate must be a positive integer');
  // Cents and piasters are both hundredths, so piasters = cents × rate.
  const piasters = (BigInt(usdCents) * BigInt(egpPerUsdMicro) + MICRO - 1n) / MICRO;
  const out = ((piasters + 99n) / 100n) * 100n;
  if (out > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('amount too large');
  return Number(out);
}
