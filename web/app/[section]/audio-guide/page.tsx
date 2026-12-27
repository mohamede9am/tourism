import type { Route, SectionCode } from '@siyaha/seo-core';
import { LinkCards } from '@/components/link-cards';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
import { audioCards } from '@/lib/audio/cards';
import { audioCopy } from '@/lib/audio/copy';
import { listAudioStops } from '@/lib/audio/repository';
import { requireSection } from '@/lib/params';

const ROUTE: Route = { type: 'audioIndex' };
const copy = (section: SectionCode): ListingCopy => audioCopy(section);

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function AudioGuidePage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const words = audioCopy(section);
  return (
    <ListingPage section={section} route={ROUTE} copy={words}>
      <LinkCards items={audioCards(section, listAudioStops(section))} stack />
      <section className="mt-12 max-w-prose">
        <h2 className="text-2xl font-semibold">{words.how}</h2>
        <ol className="mt-4 list-decimal space-y-3 ps-5 leading-relaxed">
          {words.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </ListingPage>
  );
}
