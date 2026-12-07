import { redirect } from 'next/navigation';

interface EnRedirectProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function EnLocaleRedirect({ params }: EnRedirectProps) {
  const { slug } = await params;
  if (!slug || slug.length === 0) {
    redirect('/');
  }
  redirect(`/${slug.join('/')}`);
}
