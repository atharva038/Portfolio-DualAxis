import {
  BedDouble,
  BookOpenCheck,
  Building2,
  Camera,
  Factory,
  GraduationCap,
  Landmark,
  Rocket,
  ShoppingBag,
  Stethoscope,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import type { IndustryIconName } from '@/lib/industries';

const ICONS: Record<IndustryIconName, typeof Store> = {
  education: GraduationCap,
  coaching: BookOpenCheck,
  healthcare: Stethoscope,
  retail: ShoppingBag,
  restaurant: UtensilsCrossed,
  business: Store,
  realEstate: Building2,
  manufacturing: Factory,
  hospitality: BedDouble,
  trust: Landmark,
  portfolio: Camera,
  startup: Rocket,
};

export default function IndustryIcon({ icon, className }: { icon: IndustryIconName; className?: string }) {
  const Icon = ICONS[icon];
  return <Icon className={className} aria-hidden="true" />;
}
