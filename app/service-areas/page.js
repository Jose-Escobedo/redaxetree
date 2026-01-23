
import BreadcrumbBanner from '@/components/BreadcrumbBanner'; 
import ServiceAreasContent from '@/components/ServiceAreasContent';

export default function RatesInsurancePage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Rates & Insurance' },
  ];

  return (
    <>
      <BreadcrumbBanner crumbs={crumbs} />
      <ServiceAreasContent />
    </>
  );
}


