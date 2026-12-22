import { ImageResponse } from 'next/og';
import { requireSection, sectionParams } from '@/lib/params';
import { SHARE_IMAGE_SIZE, shareImage, shareImageFonts } from '@/lib/share-image';

export const generateStaticParams = sectionParams;
export const dynamic = 'force-static';
export const size = SHARE_IMAGE_SIZE;
export const contentType = 'image/png';

export default async function Image(props: { params: Promise<{ section: string }> | { section: string } }) {
  const section = requireSection((await props.params).section);
  return new ImageResponse(shareImage(section), { ...size, fonts: await shareImageFonts(section) });
}
