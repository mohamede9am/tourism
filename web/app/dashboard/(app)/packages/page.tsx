import { PackagesScreen } from '@/components/dashboard/packages/packages-screen';
import { editorOptions } from '@/lib/dashboard/content/options';
import { dashLocale } from '@/lib/dashboard/session';

export default async function Page() {
  return <PackagesScreen options={editorOptions(await dashLocale())} />;
}
