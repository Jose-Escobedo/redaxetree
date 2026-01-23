import PrivacyPolicyContent from '@/components/PrivacyPolicyContent';
import BreadcrumbBanner from '@/components/BreadcrumbBanner'; 

export default function PrivacyPolicyPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Privacy Policy' },
  ];

  return (
    <>
      <BreadcrumbBanner crumbs={crumbs} />
      <PrivacyPolicyContent />
    </>
  );
}
