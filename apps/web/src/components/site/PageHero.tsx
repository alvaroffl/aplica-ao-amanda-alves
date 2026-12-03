import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE } from '@/brand/clinic';
import { BlossomBranch } from '@/components/brand/BlossomBranch';
import { MarbleBackground } from '@/components/brand/MarbleBackground';
import { TransitionLink } from '@/components/motion/PageTransition';
import { Reveal, RevealText } from '@/components/motion/Reveal';

/** Abertura das páginas internas: trilha de navegação, título e texto sobre o mármore. */
export function PageHero({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <section
      aria-labelledby="pagina-titulo"
      className="relative isolate overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14"
    >
      <MarbleBackground spot />
      <BlossomBranch className="-right-20 -top-6 w-[240px] opacity-80 sm:w-[380px] lg:w-[480px]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label={t('site.breadcrumb')}>
          <ol className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <li>
              <TransitionLink to={SITE.home} className="hover:text-foreground">
                {t('site.nav.home')}
              </TransitionLink>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-3" />
            </li>
            <li aria-current="page" className="text-foreground">
              {title}
            </li>
          </ol>
        </nav>
        <div className="mt-10 max-w-3xl">
          <Reveal as="p" className="eyebrow">
            {eyebrow}
          </Reveal>
          <RevealText
            as="h1"
            id="pagina-titulo"
            text={title}
            className="mt-4 text-balance text-4xl leading-[1.08] sm:text-6xl"
          />
          <Reveal delay={150} className="gold-hairline mt-6 w-24" aria-hidden />
          {text && (
            <Reveal as="p" delay={220} className="mt-6 max-w-2xl text-lg text-muted-foreground">
              {text}
            </Reveal>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
