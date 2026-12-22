import { ArticlePage, articleMetadata, articleStaticParams, type ArticleParams } from '@/components/article-page';

export const generateStaticParams = articleStaticParams('history');

export const generateMetadata = ({ params }: { params: ArticleParams }) => articleMetadata('history', params);

export default function Page({ params }: { params: ArticleParams }) {
  return <ArticlePage kind="history" params={params} />;
}
