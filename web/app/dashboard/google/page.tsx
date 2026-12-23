import { GoogleReturn } from '@/components/dashboard/seo/google-return';

/**
 * Outside the signed-in area on purpose: the session cookie is not sent when another site opens this page, so a
 * check here would send the owner to the sign-in screen. The page itself shows nothing private.
 */
export default function Page() {
  return <GoogleReturn />;
}
