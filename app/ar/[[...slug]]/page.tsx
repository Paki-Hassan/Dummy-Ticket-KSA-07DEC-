import { redirect } from 'next/navigation';

interface ArRedirectProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function ArLocaleRedirect({ params }: ArRedirectProps) {
  const { slug } = await params;
  if (!slug || slug.length === 0) {
    redirect('/?lang=ar');
  }
  redirect(`/${slug.join('/')}?lang=ar`);
}
