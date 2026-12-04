import { ServicePage, serviceMetadata, serviceParams } from '@/views/pages';

export const dynamicParams = false;
export const generateStaticParams = serviceParams;

export async function generateMetadata({ params }) {
  const { service } = await params;
  return serviceMetadata('es', service);
}

export default async function Page({ params }) {
  const { service } = await params;
  return <ServicePage lang="es" slug={service} />;
}
