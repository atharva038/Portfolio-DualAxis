import type { Metadata } from 'next';
import IndustriesIndex from '@/components/IndustriesIndex';
import { COMPANY } from '@/lib/company';

const description =
  'Websites, apps, ERP and AI for colleges, coaching classes, clinics, shops, restaurants, builders, manufacturers, hotels, trusts and startups.';

export const metadata: Metadata = {
  title: 'Industries we serve | Dual Axis',
  description: `${description} A brand of ${COMPANY.legalName}.`,
  alternates: { canonical: '/industries' },
  openGraph: { title: 'Industries we serve | Dual Axis', description, url: '/industries' },
};

export default function Page() {
  return <IndustriesIndex />;
}
