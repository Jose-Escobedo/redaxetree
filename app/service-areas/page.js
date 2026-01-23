
import BreadcrumbBanner from '@/components/BreadcrumbBanner'; 
import ServiceAreasContent from '@/components/ServiceAreasContent';

export default function ServiceAreasPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Service Areas' },
  ];

  return (
    <>
      <BreadcrumbBanner crumbs={crumbs} />
      <ServiceAreasContent />
    </>
  );
}


