import { JoinForm } from '@/components/dashboard/team/join-form';

/** Where an invitation or a new password link leads. Its secret comes after `#`, so no server sees it in a log. */
export default function JoinPage() {
  return <JoinForm />;
}
