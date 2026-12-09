import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { VISA_PAGES, getVisaPageBySlug } from '@/lib/visa-pages';
import { VisaLandingTemplate } from '@/components/VisaLandingTemplate';

interface VisaPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return VISA_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: VisaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = getVisaPageBySlug(slug);
  if (!config) {
    return {
      title: 'Visa Services | Dummy Ticket KSA',
    };
  }

  return {
    title: `${config.title}${config.subtitle ? ` (${config.subtitle})` : ''} — Flight, Hotel & Travel Insurance | Dummy Ticket KSA`,
    description: config.heroDescription,
  };
}

export default async function VisaPackagePage({ params }: VisaPageProps) {
  const { slug } = await params;
  const config = getVisaPageBySlug(slug);
  if (!config) {
    notFound();
  }

  return <VisaLandingTemplate config={config} />;
}
