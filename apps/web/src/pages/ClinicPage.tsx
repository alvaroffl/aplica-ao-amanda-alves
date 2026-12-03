import { useTranslation } from 'react-i18next';
import { Reveal } from '@/components/motion/Reveal';
import { PageHero } from '@/components/site/PageHero';
import {
  AboutSection,
  BookingCta,
  HighlightsList,
  SectionHeading,
  TestimonialsSection,
} from '@/components/site/sections';
import { SiteLayout } from '@/components/site/SiteLayout';
import { usePageMeta } from '@/lib/seo';

/** A clínica: quem é Amanda Alves, a missão, os números e os diferenciais. */
export function ClinicPage() {
  const { t } = useTranslation();
  usePageMeta({ title: t('site.nav.clinic'), description: t('site.meta.clinic') });
  return (
    <SiteLayout>
      <PageHero
        eyebrow={t('home.aboutEyebrow')}
        title={t('site.nav.clinic')}
        text={t('site.clinic.intro')}
      />
      <AboutSection full />

      <section aria-labelledby="diferenciais-titulo" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={t('site.clinic.whyEyebrow')}
            title={t('site.clinic.whyTitle')}
            id="diferenciais-titulo"
          />
        </div>
        <HighlightsList className="mt-14" />
        <Reveal
          as="p"
          className="mx-auto mt-16 max-w-3xl px-4 text-center font-display text-2xl italic leading-snug sm:text-3xl"
        >
          “{t('home.quote')}”
        </Reveal>
      </section>

      <TestimonialsSection />
      <BookingCta />
    </SiteLayout>
  );
}
