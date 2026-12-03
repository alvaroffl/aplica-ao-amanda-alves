import { AtSign, CalendarHeart, Clock, Mail, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CLINIC, SITE, whatsappUrl } from '@/brand/clinic';
import { GlassCard } from '@/components/brand/GlassCard';
import { GoldButton } from '@/components/brand/GoldButton';
import { Reveal } from '@/components/motion/Reveal';
import { PageHero } from '@/components/site/PageHero';
import { BookingCta } from '@/components/site/sections';
import { SiteLayout } from '@/components/site/SiteLayout';
import { usePageMeta } from '@/lib/seo';

/** Contato: canais da clínica, horário de atendimento e atalho para agendar. */
export function ContactPage() {
  const { t } = useTranslation();
  usePageMeta({ title: t('home.contact'), description: t('site.meta.contact') });

  const channels = [
    {
      key: 'whatsapp',
      icon: MessageCircle,
      label: 'WhatsApp',
      value: CLINIC.whatsappLabel,
      href: whatsappUrl(t('common.whatsappGreeting')),
      external: true,
    },
    {
      key: 'email',
      icon: Mail,
      label: t('site.contact.email'),
      value: CLINIC.email,
      href: `mailto:${CLINIC.email}`,
      external: false,
    },
    {
      key: 'instagram',
      icon: AtSign,
      label: 'Instagram',
      value: CLINIC.instagramHandle,
      href: CLINIC.instagram,
      external: true,
    },
  ] as const;

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t('home.talkEyebrow')}
        title={t('home.contact')}
        text={t('site.contact.intro')}
      >
        <div className="mt-8">
          <GoldButton to={SITE.book}>
            <CalendarHeart aria-hidden /> {t('home.ctaBook')}
          </GoldButton>
        </div>
      </PageHero>

      <section aria-labelledby="canais-titulo" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="canais-titulo" className="sr-only">
            {t('site.contact.channels')}
          </h2>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {channels.map((c, i) => (
              <Reveal as="li" key={c.key} delay={i * 80}>
                <GlassCard className="flex h-full flex-col p-7">
                  <span className="flex size-12 items-center justify-center rounded-full border border-gold/50 text-gold-text">
                    <c.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-xl">{c.label}</h3>
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="mt-1 break-all text-sm text-gold-text underline underline-offset-4 hover:no-underline"
                  >
                    {c.value}
                  </a>
                </GlassCard>
              </Reveal>
            ))}
            <Reveal as="li" delay={channels.length * 80}>
              <GlassCard className="flex h-full flex-col p-7">
                <span className="flex size-12 items-center justify-center rounded-full border border-gold/50 text-gold-text">
                  <Clock className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl">{t('home.hours')}</h3>
                <ul className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                  {CLINIC.hours.map((h) => (
                    <li key={h.days}>
                      {h.days}: {h.time}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          </ul>
        </div>
      </section>

      <BookingCta showDetails={false} />
    </SiteLayout>
  );
}
