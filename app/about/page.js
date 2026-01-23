
import AboutSection from '@/components/AboutSection';
import AboutTeamSection from '@/components/AboutTeamSection';
import BreadcrumbBanner from '@/components/BreadcrumbBanner';

export const metadata = {
  title: 'About Us | Red Axe Tree Services',
  description:
    'Learn more about Red Axe Tree Services, our commitment to safety, reliability, and professional tree cutting and trimming services.',
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbBanner
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
      />
      <AboutSection />
      <AboutTeamSection />
    </>
  );
}

