import { CalendarHeart } from 'lucide-react';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { SITE } from '@/brand/clinic';
import { BlossomBranch } from '@/components/brand/BlossomBranch';
import { GoldButton } from '@/components/brand/GoldButton';
import { GoldLogo } from '@/components/brand/GoldLogo';
import { MarbleBackground } from '@/components/brand/MarbleBackground';
import { CursorLight } from '@/components/motion/CursorLight';
import { GoldIntro, shouldPlayGoldIntro } from '@/components/motion/GoldIntro';
import { TransitionLink } from '@/components/motion/PageTransition';
import { Reveal, RevealText } from '@/components/motion/Reveal';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import {
  AboutSection,
  BookingCta,
  HighlightsList,
  ProceduresSection,
  SpaceSection,
  TestimonialsSection,
} from '@/components/site/sections';
import { SiteLayout } from '@/components/site/SiteLayout';
import { useIdle } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { usePageMeta } from '@/lib/seo';

// Efeito mais pesado (canvas) carregado só depois do essencial.
const PetalFall = React.lazy(() => import('@/components/motion/PetalFall'));

/**
 * Página inicial do site: a "recepção" do salão e um resumo de cada página
 * (a clínica, procedimentos, o espaço, depoimentos e contato).
 */
export function HomePage() {
  const { t } = useTranslation();
  const idle = useIdle();
  usePageMeta({ description: t('site.meta.home') });

  // Abertura "ouro derretido": 'intro' (ouro escorrendo), 'handoff' (a logo
  // real assume e o texto aparece) e 'done'. Pulada em movimento reduzido.
  const [phase, setPhase] = React.useState<'intro' | 'handoff' | 'done'>(() =>
    shouldPlayGoldIntro() ? 'intro' : 'done',
  );
  const playing = phase === 'intro';
  const logoRef = React.useRef<HTMLDivElement>(null);
  const onHandoff = React.useCallback(() => setPhase('handoff'), []);
  const onDone = React.useCallback(() => setPhase('done'), []);

  // durante a abertura a página fica parada no topo
  React.useEffect(() => {
    if (!playing) return;
    window.scrollTo(0, 0);
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = previous;
    };
  }, [playing]);

  return (
    <SiteLayout transparentHeader headerHidden={playing} whatsapp={false}>
      {phase !== 'done' && <GoldIntro target={logoRef} onHandoff={onHandoff} onDone={onDone} />}
      {phase === 'done' && <SmoothScroll />}
      <CursorLight />

      {/* ───────── Recepção (hero) ───────── */}
      <section
        id="inicio"
        aria-labelledby="titulo"
        className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-24"
      >
        <MarbleBackground parallax drawVeins spot />
        <BlossomBranch className="-right-16 top-10 w-[260px] sm:-right-10 sm:top-12 sm:w-[480px] lg:w-[640px]" />
        <BlossomBranch
          side="left"
          depth={0.04}
          className="-bottom-24 -left-24 hidden w-[380px] rotate-180 opacity-80 md:block"
        />
        {idle && (
          <React.Suspense fallback={null}>
            <PetalFall count={18} />
          </React.Suspense>
        )}

        <div className="relative mx-auto w-full max-w-4xl px-4 text-center 2xl:max-w-5xl">
          {/* a abertura desenha o ouro exatamente sobre esta logo */}
          <div
            ref={logoRef}
            className={cn('transition-opacity duration-700 ease-out', playing && 'opacity-0')}
          >
            <GoldLogo animate={!playing} halo className="mx-auto h-28 w-auto sm:h-40 2xl:h-52" />
          </div>
          {/* o texto entra depois que o ouro vira a logo (a troca de key refaz a revelação) */}
          <div key={playing ? 'aguardando' : 'entrada'} className={cn(playing && 'invisible')}>
            <Reveal as="p" delay={500} className="eyebrow mt-8">
              {t('home.eyebrowLeft')} <span aria-hidden>✦</span> {t('home.eyebrowRight')}
            </Reveal>
            <RevealText
              as="h1"
              id="titulo"
              text={t('home.title')}
              delay={650}
              className="mx-auto mt-5 max-w-3xl text-balance text-4xl leading-[1.08] sm:text-6xl 2xl:max-w-4xl 2xl:text-7xl"
            />
            <Reveal
              as="p"
              delay={950}
              className="mx-auto mt-6 max-w-xl text-balance text-lg text-muted-foreground 2xl:max-w-2xl 2xl:text-xl"
            >
              {t('home.subtitle')}
            </Reveal>
            <Reveal
              delay={1100}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <GoldButton to={SITE.book}>
                <CalendarHeart aria-hidden /> {t('home.ctaBook')}
              </GoldButton>
              <TransitionLink
                to={SITE.evaluation}
                className="inline-flex h-13 items-center rounded-full border border-gold/60 bg-background/60 px-7 text-base font-medium backdrop-blur-sm transition-colors hover:border-gold hover:bg-background/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {t('home.ctaEvaluation')}
              </TransitionLink>
            </Reveal>
          </div>
        </div>

        <a
          href="#clinica"
          className={cn(
            'absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground',
            playing && 'invisible',
          )}
        >
          {t('home.enter')}
          <span className="relative block h-10 w-px overflow-hidden bg-border" aria-hidden>
            <span className="scroll-cue absolute inset-x-0 top-0 block h-1/2 bg-gold" />
          </span>
        </a>
      </section>

      <AboutSection />
      <HighlightsList className="pb-20 sm:pb-28" />
      <ProceduresSection />
      <SpaceSection />
      <TestimonialsSection />
      <BookingCta />
    </SiteLayout>
  );
}
