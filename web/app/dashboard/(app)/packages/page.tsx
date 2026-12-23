import { PackagesScreen } from '@/components/dashboard/packages/packages-screen';
import { packages } from '@/lib/content/seed';
import { editorOptions } from '@/lib/dashboard/content/options';
import { dashLocale } from '@/lib/dashboard/session';

export default async function Page() {
  return <PackagesScreen options={editorOptions(await dashLocale())} shipped={packages.map(({ id }) => id)} />;
}
