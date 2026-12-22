# Visitor requests (leads)

## What happens

1. A visitor fills in the booking box on a tour page or the "Plan your trip" form and presses the WhatsApp button.
2. The browser makes a short code (`L-XXXXXX`), writes it into the WhatsApp message next to the page reference
   (`Ref: P-1FZ0XY0 L-K5SHKZ`), and opens WhatsApp. Nothing waits for a server.
3. In the background the same answers go to `POST /api/leads` on the site, which passes them to the API
   (`POST /api/public/leads`). If the API is down the visitor notices nothing; only the record is missing.
4. The team sees the request under `/dashboard/leads`, finds the chat by searching WhatsApp for the code, and marks
   the request answered, booked or lost.

## What is stored

Which tour or plan, the date, the number of days and people, interests, guide language, the visitor's free-text note,
the page reference and the code. **No name and no phone number**: those exist only in WhatsApp. The free-text note is
the one place a visitor could type something personal, so leads are never given to the AI assistant.

## Limits and what is missing

- The open endpoint accepts a fixed shape only, at most 4 kB through the site, and answers with the code alone.
- The API's rate limit is a per-process backstop. Because the site forwards requests, the API sees the site's
  address, not the visitor's: put a per-visitor limit at the proxy or CDN before launch.
- A privacy page saying what is recorded does not exist yet. It is needed before the site opens.
- The same code sent twice is stored once.
- When Hena is connected, the inbound WhatsApp webhook can match the code and link the chat to the lead itself.
