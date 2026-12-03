import { useTranslation } from 'react-i18next';
import { PageHero } from '@/components/site/PageHero';
import { BookingCta, HighlightsList, SpaceSection } from '@/components/site/sections';
import { SiteLayout } from '@/components/site/SiteLayout';
import { usePageMeta } from '@/lib/seo';

/** O espaço: galeria de fotos reais do salão. */
export function SpacePage() {
  const { t } = useTranslation();
  usePageMeta({ title: t('home.space.title'), description: t('site.meta.space') });
  return (
    <SiteLayout>
      <PageHero
        eyebrow={t('home.space.eyebrow')}
        title={t('home.space.title')}
        text={t('home.space.text')}
      />
      <SpaceSection showMore={false} />
      <HighlightsList className="pb-20 sm:pb-28" />
      <BookingCta />
    </SiteLayout>
  );
}
