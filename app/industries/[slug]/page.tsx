import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import IndustryPage from '@/components/IndustryPage';
import { INDUSTRIES, getIndustry } from '@/lib/industries';
import { COMPANY } from '@/lib/company';

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return {
    title: `${industry.seo.title} | Dual Axis`,
    description: `${industry.seo.description} A brand of ${COMPANY.legalName}.`,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      title: `${industry.seo.title} | Dual Axis`,
      description: industry.seo.description,
      url: `/industries/${industry.slug}`,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getIndustry(slug)) notFound();
  return <IndustryPage slug={slug} />;
}
