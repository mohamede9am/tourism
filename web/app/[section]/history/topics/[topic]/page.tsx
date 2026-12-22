import { TopicPage, topicMetadata, topicStaticParams, type TopicParams } from '@/components/topic-page';

export const generateStaticParams = topicStaticParams('history');

export const generateMetadata = ({ params }: { params: TopicParams }) => topicMetadata('history', params);

export default function Page({ params }: { params: TopicParams }) {
  return <TopicPage kind="history" params={params} />;
}
