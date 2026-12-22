/**
 * A short, stable reference for a page. The visitor's first WhatsApp message carries it, and the inbound webhook
 * from Hena uses it to link the chat to the page it came from (docs/engineering/03-hena-integration.md, flow 2).
 */
export const pageReference = (path: string): string => {
  let hash = 2166136261;
  for (const char of path) {
    hash ^= char.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }
  return `P-${(hash >>> 0).toString(36).toUpperCase().padStart(7, '0')}`;
};

/** Null when no number is configured: the button is then not rendered at all. */
export interface WhatsAppMessage {
  readonly greeting: string;
  readonly subject: string;
  /** The page the visitor is on; becomes the reference in the message. */
  readonly path: string;
}

export const whatsappLink = (number: string, message: WhatsAppMessage): string | null => {
  if (!number) return null;
  const text = `${message.greeting} ${message.subject}\nRef: ${pageReference(message.path)}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
};
