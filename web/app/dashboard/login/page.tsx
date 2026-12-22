import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/dashboard/login-form';
import { sessionToken } from '@/lib/dashboard/session';

export default async function LoginPage() {
  if (await sessionToken()) redirect('/dashboard');
  return <LoginForm />;
}
