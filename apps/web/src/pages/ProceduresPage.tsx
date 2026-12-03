import { ArrowRight, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CLINIC, SITE } from '@/brand/clinic';
import { GlassCard } from '@/components/brand/GlassCard';
import { GoldButton } from '@/components/brand/GoldButton';
import { MarbleBackground } from '@/components/brand/MarbleBackground';
import { TransitionLink } from '@/components/motion/PageTransition';
import { Reveal } from '@/components/motion/Reveal';
import { PageHero } from '@/components/site/PageHero';
import { BookingCta, EvaluationCard } from '@/components/site/sections';
import { SiteLayout } from '@/components/site/SiteLayout';
import { usePageMeta } from '@/lib/seo';

/** Procedimentos: cada família com o que o site oficial informa e o botão de agendar. */
export function ProceduresPage() {
  const { t } = useTranslation();
  usePageMeta({ title: t('home.procedures'), description: t('site.meta.procedures') });
  return (
    <SiteLayout>
      <PageHero
        eyebrow={t('home.expertise')}
        title={t('home.procedures')}
        text={t('site.procedures.intro')}
      >
        <nav aria-label={t('site.procedures.index')} className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {CLINIC.procedures.map((p) => (
              <li key={p.key}>
                <a
                  href={`#${p.key}`}
                  className="inline-flex h-9 items-center rounded-full border border-gold/40 bg-background/70 px-4 text-sm backdrop-blur-sm transition-colors hover:border-gold"
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <section
        className="relative isolate overflow-hidden py-16 sm:py-24"
        aria-label={t('home.procedures')}
      >
        <MarbleBackground className="opacity-50" />
        <ol className="relative mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          {CLINIC.procedures.map((p, i) => (
            <Reveal as="li" key={p.key} id={p.key} className="scroll-mt-24">
              <GlassCard
                as="article"
                aria-labelledby={`${p.key}-titulo`}
                className="grid gap-8 p-7 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] md:items-start"
              >
                <span className="text-gold-metal font-display text-5xl leading-none" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h2 id={`${p.key}-titulo`} className="font-display text-3xl">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-muted-foreground">{p.text}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <GoldButton to={SITE.book} size="sm">
                      {t('home.bookThis', { name: p.title })}
                    </GoldButton>
                    <TransitionLink
                      to={SITE.evaluation}
                      className="inline-flex items-center gap-2 text-sm font-medium text-gold-text underline underline-offset-4"
                    >
                      {t('home.ctaEvaluation')}
                      <ArrowRight className="size-4" aria-hidden />
                    </TransitionLink>
                  </div>
                </div>
                <div>
                  <h3 className="eyebrow">{t('site.procedures.highlights')}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {p.details.map((d) => (
                      <li key={d} className="flex gap-2.5 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-gold-text" aria-hidden />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </Reveal>
          ))}
          <Reveal as="li">
            <EvaluationCard className="sm:p-10" />
          </Reveal>
        </ol>
        <p className="relative mx-auto mt-10 max-w-3xl px-4 text-center text-sm text-muted-foreground">
          {t('site.procedures.pricesNote')}
        </p>
      </section>

      <BookingCta />
    </SiteLayout>
  );
}
