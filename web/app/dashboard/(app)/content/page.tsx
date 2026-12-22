import { ContentScreen } from '@/components/dashboard/content/content-screen';
import { contentRows } from '@/lib/dashboard/content-rows';

export default function Page() {
  return <ContentScreen rows={contentRows()} />;
}
