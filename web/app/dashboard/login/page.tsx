import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/dashboard/team/login-form';
import { currentUser } from '@/lib/dashboard/session';

export default async function LoginPage() {
  if (await currentUser()) redirect('/dashboard');
  return <LoginForm />;
}
