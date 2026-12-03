import type { ReactNode } from 'react';
import { SiteLayout } from '@/components/site/SiteLayout';

/**
 * Páginas de serviço do site (agendamento, link seguro, privacidade, 404):
 * o mesmo cabeçalho e rodapé do site, com o conteúdo numa coluna central.
 */
export function PublicLayout({
  children,
}: {
  business?: { name: string; logo_url: string | null; slug: string; phone?: string | null } | null;
  children: ReactNode;
}) {
  return (
    <SiteLayout mainClassName="relative isolate">
      {/* faixa de mármore no topo, esmaecendo: a "parede" da recepção ao fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[26rem] overflow-hidden opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      >
        <div className="marble-surface decor-in absolute inset-0" />
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">{children}</div>
    </SiteLayout>
  );
}
