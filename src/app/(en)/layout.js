import RootDocument, { baseMetadata, viewport } from '@/views/RootDocument';

export { viewport };
export const metadata = baseMetadata;

export default function Layout({ children }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
