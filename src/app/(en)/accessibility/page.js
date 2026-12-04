import { AccessibilityPage, accessibilityMetadata } from '@/views/pages';

export const metadata = accessibilityMetadata('en');

export default function Page() {
  return <AccessibilityPage lang="en" />;
}
