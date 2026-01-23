import ServicesSection from '@/components/ServicesSection';
import BreadcrumbBanner from '@/components/BreadcrumbBanner';
import ServicesDetailTabs from '@/components/ServicesTabs';
import CallToBook from '@/components/CallToBook';

export const metadata = {
  title: 'Tree Services | Red Axe Tree Services',
  description:
    'Explore the professional tree services offered by Red Axe Tree Services, including tree removal, trimming, pruning, and emergency tree work throughout Los Angeles and surrounding areas.',
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbBanner
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Tree Services' },
        ]}
      />

      <ServicesSection />

      <ServicesDetailTabs />

      <CallToBook />
    </>
  );
}
