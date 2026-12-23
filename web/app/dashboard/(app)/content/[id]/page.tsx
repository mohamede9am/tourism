import { ArticleEditor } from '@/components/dashboard/articles/article-editor';
import { editorOptions } from '@/lib/dashboard/content/options';
import { dashLocale } from '@/lib/dashboard/session';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ArticleEditor key={id} id={id} options={editorOptions(await dashLocale())} />;
}
