import { Suspense } from 'react';
import { ArticleList } from '@/components/dashboard/articles/article-list';
import { editorOptions } from '@/lib/dashboard/content/options';
import { dashLocale } from '@/lib/dashboard/session';

export default async function Page() {
  return (
    <Suspense>
      <ArticleList options={editorOptions(await dashLocale())} />
    </Suspense>
  );
}
