# The visitor's assistant

The button "Ask about your trip" on every public page. It answers from the pages of the site and nothing else, links
the pages it answered from, and hands over to WhatsApp when the site has no answer. `05-ai-assistant.md` covers the
other assistant, the one inside the dashboard.

## How it answers

1. **Passages** (`web/lib/assistant/passages.ts`): every tour (overview with price line, programme, what is
   included), place, article section, question-and-answer and the about, contact and questions pages, per language.
2. **Retrieval** (`retrieve.ts`, `words.ts`): BM25 over those passages with light English and Arabic stemming, a
   short synonym list (cost and price; بكام and سعر), and stop words that include Egyptian and Gulf Arabic. A
   question asked on a page leans to that page; a price or booking question leans to tour pages.
3. **Coverage gate** (`compose.ts`): a passage must speak to most of the question, weighing rare words more. A
   question whose key word no page uses ("flights", "safe") gets no answer and a hand-over, not a near miss.
4. **Answer**:
   - With no key: the passage's own words under its own heading ("This is what the site says"), so the visitor sees
     which question was answered.
   - With `ANTHROPIC_API_KEY`: the model words a short answer from the matching passages only. It is told to state
     no price, hour or number that is not in them. If the call fails, the answer falls back to the passage.

## Settings (web server environment)

| Variable | Meaning |
|---|---|
| `ANTHROPIC_API_KEY` | Optional. Turns on model-written answers |
| `ASSISTANT_MODEL` | Model id; default `claude-haiku-5-5`. Confirm the id in the Anthropic console |
| `ASSISTANT_DAILY_LIMIT` | Model answers per day (default 400); after that, answers come from the site's own words |
| `API_INTERNAL_URL` | Where questions are reported for the dashboard |

## Privacy and limits

- Email addresses and phone numbers are removed from a question before it goes to the model or to the log.
- A question is stored with its language, whether the site answered and the page it rested on. No name, no address.
  The same question asked again is counted, not stored twice; a line nobody asks for 180 days is dropped.
- 15 questions per address in five minutes. Both limits live in memory on the web server and reset when it restarts.
- The privacy page says all of this. It is a draft for the owner to review.

## Dashboard: Visitor questions

Most asked first, with "Not answered" as the default view. That list is the content plan: each line is a page, a
section or a question-and-answer the site is missing. The first gaps seen in testing: is Cairo safe, what to wear in
a mosque, the best time to visit, tours with children, the cancellation policy.

## Not built

- Checking a date inside the chat (the calendar on the tour page does it).
- Sending the conversation to Hena as a contact; today the hand-over is a WhatsApp link with the question filled in.
- German and Russian: the stemmer handles English and Arabic only.
