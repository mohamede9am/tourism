import { TopicPage, topicMetadata, topicStaticParams, type TopicParams } from '@/components/topic-page';

export const generateStaticParams = topicStaticParams('guide');

export const generateMetadata = ({ params }: { params: TopicParams }) => topicMetadata('guide', params);

export default function Page({ params }: { params: TopicParams }) {
  return <TopicPage kind="guide" params={params} />;
}
