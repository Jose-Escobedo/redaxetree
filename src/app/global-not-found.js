import Link from 'next/link';
import { site } from '@/config/site';
import RootDocument, { viewport } from '@/views/RootDocument';
import { NotFoundContent } from '@/views/pages';

export { viewport };
export const metadata = {
  title: `Page not found | ${site.name}`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootDocument lang="en">
      <NotFoundContent lang="en" />
      <p lang="es" className="not-found__es">
        ¿Busca la versión en español? <Link href="/es">Ir al inicio en español</Link>
      </p>
    </RootDocument>
  );
}
