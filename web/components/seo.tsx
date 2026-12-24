import Link from 'next/link';
import { absoluteUrl, breadcrumbList, serializeJsonLd, type JsonLd as JsonLdData } from '@siyaha/seo-core';
import { siteUrl } from '@/lib/site';

export function JsonLd({ data }: { data: JsonLdData | null }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

export interface Crumb {
  readonly name: string;
  /** A path from `pathFor`. The last crumb is the current page. */
  readonly path: string;
}

/** Visible breadcrumbs and their structured data from one list, so the two can never disagree. */
export function Breadcrumbs({ crumbs }: { crumbs: readonly Crumb[] }) {
  if (crumbs.length < 2) return null;
  const base = siteUrl();
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-x-2">
          {crumbs.map((crumb, index) => {
            const last = index === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex gap-x-2">
                {last ? (
                  <span aria-current="page">{crumb.name}</span>
                ) : (
                  <>
                    <Link
                      prefetch={false}
                      href={crumb.path}
                      className="-my-1 inline-block py-1 underline-offset-4 hover:underline"
                    >
                      {crumb.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={breadcrumbList(crumbs.map((crumb) => ({ name: crumb.name, url: absoluteUrl(base, crumb.path) })))}
      />
    </>
  );
}
