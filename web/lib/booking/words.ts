/** The name of something the team wrote in two languages, falling back to English when the Arabic is empty. */
export const nameOf = ({ en, ar }: { readonly en: string; readonly ar: string }, locale: string): string =>
  locale.startsWith('ar') && ar ? ar : en;
