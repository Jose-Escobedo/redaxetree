import BreadcrumbBanner from '@/components/BreadcrumbBanner';
import GuidanceSection from '@/components/GuidanceSection';

export const metadata = {
  title: 'Blog | Red Axe Tree Services',
  description:
    'Professional tree cutting, trimming, and removal services in Los Angeles and surrounding areas.',
};

export default function GuidancePage() {
  return (
    <>
      <BreadcrumbBanner
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog' },
        ]}
      />
      <GuidanceSection />
    </>
  );
}
