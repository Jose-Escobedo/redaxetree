import { ContactPage, contactMetadata } from '@/views/pages';

export const metadata = contactMetadata('en');

export default function Page() {
  return <ContactPage lang="en" />;
}
