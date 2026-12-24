import { MediaScreen } from '@/components/dashboard/media/media-screen';
import { editorOptions } from '@/lib/dashboard/content/options';
import { dashLocale } from '@/lib/dashboard/session';

export default async function Page() {
  return <MediaScreen options={editorOptions(await dashLocale())} />;
}
