import {
  ArrowRight,
  AtSign,
  CalendarHeart,
  Clock,
  Gem,
  Gift,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CLINIC, SITE, whatsappUrl } from '@/brand/clinic';
import { ArchFrame } from '@/components/brand/ArchFrame';
import { BlossomBranch } from '@/components/brand/BlossomBranch';
import { GlassCard } from '@/components/brand/GlassCard';
import { GoldButton } from '@/components/brand/GoldButton';
import { MarbleBackground } from '@/components/brand/MarbleBackground';
import { SpaceGallery, SpacePhoto } from '@/components/brand/SpaceGallery';
import { TransitionLink } from '@/components/motion/PageTransition';
import { Reveal, RevealText } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';

const HIGHLIGHT_ICONS = {
  mapping: Gem,
  natural: Sparkles,
  biosafety: ShieldCheck,
  evaluation: Gift,
} as const;

export function SectionHeading({
  eyebrow,
  title,
  id,
  as = 'h2',
}: {
  eyebrow: string;
  title: string;
  id: string;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className="text-center">
      <Reveal as="p" className="eyebrow">
        {eyebrow}
      </Reveal>
      <RevealText as={as} id={id} text={title} className="mt-4 text-balance text-3xl sm:text-5xl" />
      <Reveal delay={200} className="gold-hairline mx-auto mt-6 w-24" aria-hidden />
    </div>
  );
}

/** Link discreto "Saiba mais →" que leva à página completa de cada seção. */
export function MoreLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <TransitionLink
      to={to}
      className="inline-flex items-center gap-2 text-sm font-medium text-gold-text underline underline-offset-4 hover:no-underline"
    >
      {children}
      <ArrowRight className="size-4" aria-hidden />
    </TransitionLink>
  );
}

/** Quem é Amanda Alves: foto em arco, textos, missão e números da clínica. */
export function AboutSection({ full = false }: { full?: boolean }) {
  const { t } = useTranslation();
  const paragraphs = full
    ? (['about1', 'about2', 'about3'] as const)
    : (['about1', 'about2'] as const);
  return (
    <section
      id="clinica"
      aria-labelledby="clinica-titulo"
      className="cv-auto relative scroll-mt-20 overflow-hidden py-20 [--cv-h:1400px] sm:py-28 lg:[--cv-h:800px]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 sm:px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-20">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <img
            src="/brand/pampas.svg"
            alt=""
            aria-hidden
            width={160}
            height={520}
            loading="lazy"
            className="pointer-events-none absolute -left-8 bottom-0 h-[78%] w-auto opacity-80 sm:-left-16"
          />
          <ArchFrame className="relative aspect-[3/4.2]">
            <SpacePhoto
              photo="recepcao"
              alt={t('home.space.photos.recepcao.alt')}
              sizes="(min-width: 768px) 24rem, 90vw"
            />
          </ArchFrame>
        </Reveal>
        <div>
          <Reveal as="p" className="eyebrow">
            {t('home.aboutEyebrow')}
          </Reveal>
          <RevealText
            id="clinica-titulo"
            text={t('home.aboutTitle')}
            className="mt-4 text-balance text-3xl sm:text-5xl"
          />
          <div className="mt-6 space-y-4 text-muted-foreground">
            {paragraphs.map((k, i) => (
              <Reveal as="p" key={k} delay={100 + i * 80}>
                {t(`home.${k}`)}
              </Reveal>
            ))}
          </div>
          <Reveal
            as="blockquote"
            delay={320}
            className="mt-8 border-l-2 border-gold pl-5 font-display text-xl italic"
          >
            “{t('home.mission')}”
          </Reveal>
          <dl className="relative mt-10 grid grid-cols-3 gap-4 border-t pt-8">
            {(['procedures', 'years', 'natural'] as const).map((k, i) => (
              <Reveal key={k} delay={i * 100}>
                <dt className="sr-only">{t(`home.stats.${k}Label`)}</dt>
                <dd className="text-gold-metal font-display text-3xl sm:text-4xl">
                  {t(`home.stats.${k}`)}
                </dd>
                <dd className="mt-1 text-[11px] leading-tight text-muted-foreground sm:text-xs sm:uppercase sm:tracking-[0.2em]">
                  {t(`home.stats.${k}Label`)}
                </dd>
              </Reveal>
            ))}
          </dl>
          {!full && (
            <Reveal delay={200} className="mt-10">
              <MoreLink to={SITE.clinic}>{t('site.more.clinic')}</MoreLink>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/** Os quatro diferenciais da clínica, com ícone. */
export function HighlightsList({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <ul
      className={cn(
        'mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4',
        className,
      )}
    >
      {CLINIC.highlights.map((k, i) => {
        const Icon = HIGHLIGHT_ICONS[k];
        return (
          <Reveal as="li" key={k} delay={i * 90} className="text-center">
            <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-gold/50 text-gold-text">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-4 font-display text-lg">{t(`home.highlights.${k}.title`)}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t(`home.highlights.${k}.text`)}</p>
          </Reveal>
        );
      })}
    </ul>
  );
}

/** Cartão escuro da avaliação gratuita. */
export function EvaluationCard({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <div
      className={cn(
        'relative isolate flex h-full flex-col justify-center overflow-hidden rounded-2xl bg-ink p-7 text-[#f4efe6]',
        className,
      )}
    >
      <MarbleBackground variant="dark" overlay={false} className="opacity-60" />
      <div className="relative">
        <p className="font-display text-2xl">{t('home.evaluationTitle')}</p>
        <p className="mt-2 text-sm text-[#d9d2c6]">{t('home.evaluationText')}</p>
        <GoldButton to={SITE.evaluation} size="sm" className="mt-6">
          {t('home.ctaEvaluation')}
        </GoldButton>
      </div>
    </div>
  );
}

/** Grade de procedimentos (vidro jateado sobre mármore) da página inicial. */
export function ProceduresSection() {
  const { t } = useTranslation();
  return (
    <section
      id="procedimentos"
      aria-labelledby="procedimentos-titulo"
      className="cv-auto relative isolate scroll-mt-20 overflow-hidden py-20 [--cv-h:1820px] sm:py-28 lg:[--cv-h:950px]"
    >
      <MarbleBackground className="opacity-70" />
      <BlossomBranch
        side="left"
        depth={0.05}
        className="-left-20 -top-10 w-[280px] opacity-70 sm:w-[420px]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t('home.expertise')}
          title={t('home.procedures')}
          id="procedimentos-titulo"
        />
        <ol className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CLINIC.procedures.map((p, i) => (
            <Reveal as="li" key={p.key} delay={i * 90}>
              <GlassCard className="flex h-full flex-col p-7">
                <span className="text-gold-metal font-display text-4xl" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.text}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <TransitionLink
                    to={SITE.book}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gold-text underline underline-offset-4"
                  >
                    {t('home.bookThis', { name: p.title })}
                    <ArrowRight className="size-4" aria-hidden />
                  </TransitionLink>
                  <TransitionLink
                    to={`${SITE.procedures}#${p.key}`}
                    className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                    aria-label={t('site.more.procedureAria', { name: p.title })}
                  >
                    {t('site.more.details')}
                  </TransitionLink>
                </div>
              </GlassCard>
            </Reveal>
          ))}
          <Reveal as="li" delay={CLINIC.procedures.length * 90}>
            <EvaluationCard />
          </Reveal>
        </ol>
      </div>
    </section>
  );
}

/** Galeria do espaço com título. */
export function SpaceSection({ showMore = true }: { showMore?: boolean }) {
  const { t } = useTranslation();
  return (
    <section
      id="espaco"
      aria-labelledby="espaco-titulo"
      className="cv-auto scroll-mt-20 overflow-hidden py-20 [--cv-h:2050px] sm:py-28 lg:[--cv-h:1180px]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t('home.space.eyebrow')}
          title={t('home.space.title')}
          id="espaco-titulo"
        />
        <Reveal as="p" className="mx-auto mt-6 max-w-xl text-center text-muted-foreground">
          {t('home.space.text')}
        </Reveal>
        <div className="mt-14">
          <SpaceGallery />
        </div>
        {showMore && (
          <Reveal className="mt-10 text-center">
            <MoreLink to={SITE.space}>{t('site.more.space')}</MoreLink>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Depoimentos em vidro sobre o rosa blush. */
export function TestimonialsSection() {
  const { t } = useTranslation();
  const items: readonly { name: string; service: string; text: string; demo?: boolean }[] =
    CLINIC.testimonials;
  if (items.length === 0) return null;
  const demo = items.some((x) => x.demo);
  return (
    <section
      aria-labelledby="depoimentos-titulo"
      className="cv-auto relative isolate overflow-hidden bg-blossom-100/60 py-20 [--cv-h:1200px] sm:py-28 lg:[--cv-h:720px] dark:bg-blossom-50"
    >
      <BlossomBranch className="-right-24 -top-12 w-[300px] opacity-60 sm:w-[460px]" depth={0.04} />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t('home.testimonials.eyebrow')}
          title={t('home.testimonials.title')}
          id="depoimentos-titulo"
        />
        {demo && (
          <p className="mx-auto mt-4 max-w-md text-center text-xs text-muted-foreground">
            {t('home.testimonials.demoNote')}
          </p>
        )}
        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 110}>
              <GlassCard as="figure" className="flex h-full flex-col p-7">
                <span className="text-gold-metal font-display text-5xl leading-none" aria-hidden>
                  “
                </span>
                <blockquote className="mt-2 flex-1 font-display text-lg italic leading-relaxed">
                  {item.text}
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-medium">{item.name}</span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {item.service}
                  </span>
                </figcaption>
              </GlassCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Lista de contatos e horários (sobre fundo escuro). */
export function ContactDetails({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <dl
      className={cn(
        'grid gap-8 rounded-2xl border border-gold/30 bg-white/[0.04] p-8 text-sm backdrop-blur-sm sm:grid-cols-2',
        className,
      )}
    >
      <div>
        <dt className="flex items-center gap-2 font-medium text-gold-bright">
          <Clock className="size-4" aria-hidden /> {t('home.hours')}
        </dt>
        {CLINIC.hours.map((h) => (
          <dd key={h.days} className="mt-1 text-[#d9d2c6]">
            {h.days}: {h.time}
          </dd>
        ))}
      </div>
      <div>
        <dt className="flex items-center gap-2 font-medium text-gold-bright">
          <Mail className="size-4" aria-hidden /> {t('home.contact')}
        </dt>
        <dd className="mt-1">
          <a
            className="text-[#d9d2c6] underline underline-offset-4 hover:text-gold-bright"
            href={whatsappUrl()}
          >
            {CLINIC.whatsappLabel}
          </a>
        </dd>
        <dd className="mt-1">
          <a
            className="break-all text-[#d9d2c6] underline underline-offset-4 hover:text-gold-bright"
            href={`mailto:${CLINIC.email}`}
          >
            {CLINIC.email}
          </a>
        </dd>
        <dd className="mt-1">
          <a
            className="inline-flex items-center gap-1 text-[#d9d2c6] underline underline-offset-4 hover:text-gold-bright"
            href={CLINIC.instagram}
            target="_blank"
            rel="noreferrer"
          >
            <AtSign className="size-3.5" aria-hidden /> {CLINIC.instagramHandle}
          </a>
        </dd>
      </div>
    </dl>
  );
}

/** Chamada final para agendar (mármore escuro), presente no fim das páginas. */
export function BookingCta({ showDetails = true }: { showDetails?: boolean }) {
  const { t } = useTranslation();
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="cv-auto relative isolate scroll-mt-20 overflow-hidden bg-ink py-20 text-[#f4efe6] [--cv-h:760px] sm:py-28 lg:[--cv-h:500px]"
    >
      <MarbleBackground variant="dark" spot className="opacity-90" />
      <div
        className={cn(
          'relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6',
          showDetails && 'md:grid-cols-2 md:items-center',
        )}
      >
        <div className={cn(!showDetails && 'mx-auto max-w-2xl text-center')}>
          <Reveal as="p" className="eyebrow !text-gold-bright">
            {t('home.talkEyebrow')}
          </Reveal>
          <RevealText
            id="contato-titulo"
            text={t('home.talkTitle')}
            className="mt-4 text-balance text-4xl sm:text-6xl"
          />
          <Reveal
            as="p"
            delay={150}
            className={cn('mt-4 max-w-md text-[#d9d2c6]', !showDetails && 'mx-auto')}
          >
            {t('home.talkText')}
          </Reveal>
          <Reveal
            delay={250}
            className={cn(
              'mt-8 flex flex-col gap-3 sm:flex-row',
              !showDetails && 'sm:justify-center',
            )}
          >
            <GoldButton to={SITE.book}>
              <CalendarHeart aria-hidden /> {t('home.ctaBook')}
            </GoldButton>
            <a
              href={whatsappUrl(t('common.whatsappGreeting'))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[#f4efe6]/40 px-7 text-base font-medium transition-colors hover:border-gold-bright hover:text-gold-bright focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-bright"
            >
              <MessageCircle className="size-4" aria-hidden /> {t('home.whatsapp')}
            </a>
          </Reveal>
        </div>
        {showDetails && (
          <Reveal delay={200}>
            <ContactDetails />
          </Reveal>
        )}
      </div>
    </section>
  );
}
