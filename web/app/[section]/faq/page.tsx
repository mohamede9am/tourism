import { StaticPageView, staticMetadata } from '@/components/static-page';

type Props = { params: Promise<{ section: string }> };

export const generateMetadata = ({ params }: Props) => staticMetadata(params, 'faq');

export default function Page({ params }: Props) {
  return <StaticPageView params={params} id="faq" />;
}
