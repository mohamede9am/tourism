import { ArticlePage, articleMetadata, articleStaticParams, type ArticleParams } from '@/components/article-page';

export const generateStaticParams = articleStaticParams('guide');

export const generateMetadata = ({ params }: { params: ArticleParams }) => articleMetadata('guide', params);

export default function Page({ params }: { params: ArticleParams }) {
  return <ArticlePage kind="guide" params={params} />;
}
