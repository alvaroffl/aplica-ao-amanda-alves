import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AtSign, CalendarHeart, Clock, Mail, Menu, MessageCircle, X } from 'lucide-react';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router';
import { CLINIC, SITE, whatsappUrl } from '@/brand/clinic';
import { GoldButton } from '@/components/brand/GoldButton';
import { GoldLogo } from '@/components/brand/GoldLogo';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { TransitionLink } from '@/components/motion/PageTransition';
import { cn } from '@/lib/utils';

/** Páginas do menu principal, na ordem do site oficial. */
function useNavItems() {
  const { t } = useTranslation();
  return [
    { to: SITE.home, label: t('site.nav.home'), end: true },
    { to: SITE.clinic, label: t('site.nav.clinic') },
    { to: SITE.procedures, label: t('site.nav.procedures') },
    { to: SITE.space, label: t('site.nav.space') },
    { to: SITE.contact, label: t('site.nav.contact') },
  ];
}

/** Menu do celular e tablet: painel lateral com as páginas e o botão de agendar. */
function MobileMenu() {
  const { t } = useTranslation();
  const items = useNavItems();
  const [open, setOpen] = React.useState(false);
  const { pathname } = useLocation();
  React.useEffect(() => setOpen(false), [pathname]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger
        className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
        aria-label={t('site.nav.open')}
      >
        <Menu className="size-5" aria-hidden />
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col bg-background p-6 shadow-2xl outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-right">
          <div className="flex items-center justify-between">
            <DialogPrimitive.Title className="eyebrow">{t('site.nav.label')}</DialogPrimitive.Title>
            <DialogPrimitive.Close
              className="inline-flex size-10 items-center justify-center rounded-full hover:bg-accent"
              aria-label={t('common.close')}
            >
              <X className="size-5" aria-hidden />
            </DialogPrimitive.Close>
          </div>
          <DialogPrimitive.Description className="sr-only">
            {t('site.nav.description')}
          </DialogPrimitive.Description>
          <nav aria-label={t('site.nav.label')} className="mt-8 flex-1">
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    viewTransition
                    className={({ isActive }) =>
                      cn(
                        'block border-b border-border/60 py-4 font-display text-2xl transition-colors hover:text-gold-text',
                        isActive && 'text-gold-text',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3">
            <GoldButton to={SITE.book} className="w-full">
              <CalendarHeart aria-hidden /> {t('home.ctaBook')}
            </GoldButton>
            <div className="flex items-center justify-center gap-1">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

/**
 * Cabeçalho do site. Na página inicial começa transparente sobre o mármore e
 * vira vidro jateado ao rolar; nas demais páginas já começa em vidro.
 */
export function SiteHeader({
  transparent = false,
  hidden = false,
}: {
  transparent?: boolean;
  /** escondido durante a abertura da página inicial */
  hidden?: boolean;
}) {
  const { t } = useTranslation();
  const items = useNavItems();
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const solid = !transparent || scrolled;

  return (
    <header
      className={cn(
        'inset-x-0 top-0 z-40 transition-[background-color,box-shadow,border-color,opacity] duration-500',
        hidden && 'pointer-events-none opacity-0',
        transparent ? 'fixed' : 'sticky',
        solid ? 'glass border-x-0 border-t-0' : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20">
        <TransitionLink
          to={SITE.home}
          className="flex items-center gap-2.5"
          aria-label={t('home.backToTop')}
        >
          <GoldLogo variant="mark" decorative className="h-7 w-auto" />
          <span className="font-display text-lg tracking-wide max-[359px]:sr-only">
            {CLINIC.name}
          </span>
        </TransitionLink>

        <nav aria-label={t('site.nav.label')} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  viewTransition
                  className={({ isActive }) =>
                    cn(
                      'relative px-3 py-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground',
                      'after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform',
                      isActive && 'text-foreground after:scale-x-100',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden items-center sm:flex">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
          <GoldButton to={SITE.book} size="sm" className="ml-1">
            {t('home.book')}
          </GoldButton>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

/** Rodapé do site: marca, páginas, contato, horários e links legais. */
export function SiteFooter() {
  const { t } = useTranslation();
  const items = useNavItems();
  const linkClass = 'text-[#d9d2c6] transition-colors hover:text-gold-bright';

  return (
    <footer className="relative overflow-hidden bg-ink text-sm text-[#b9b1a5] print:hidden">
      <div className="gold-hairline absolute inset-x-0 top-0" aria-hidden />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 pb-12 pt-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="w-36">
            <GoldLogo decorative className="h-auto w-full" />
            {/* reflexo num invólucro: a própria logo já usa mask para a forma */}
            <div className="floor-reflection -mt-1">
              <GoldLogo decorative className="h-auto w-full" />
            </div>
          </div>
          <p className="mt-4 max-w-xs font-display text-base italic text-[#d9d2c6]">
            “{t('home.quote')}”
          </p>
        </div>

        <nav aria-label={t('site.footer.pages')}>
          <h2 className="eyebrow !text-gold-bright">{t('site.footer.pages')}</h2>
          <ul className="mt-4 space-y-2">
            {items.map((item) => (
              <li key={item.to}>
                <TransitionLink to={item.to} className={linkClass}>
                  {item.label}
                </TransitionLink>
              </li>
            ))}
            <li>
              <TransitionLink to={SITE.book} className={linkClass}>
                {t('home.ctaBook')}
              </TransitionLink>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow !text-gold-bright">{t('home.contact')}</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a
                className={cn(linkClass, 'inline-flex items-center gap-2')}
                href={whatsappUrl(t('common.whatsappGreeting'))}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="size-4" aria-hidden /> {CLINIC.whatsappLabel}
              </a>
            </li>
            <li>
              <a
                className={cn(linkClass, 'inline-flex items-center gap-2 break-all')}
                href={`mailto:${CLINIC.email}`}
              >
                <Mail className="size-4 shrink-0" aria-hidden /> {CLINIC.email}
              </a>
            </li>
            <li>
              <a
                className={cn(linkClass, 'inline-flex items-center gap-2')}
                href={CLINIC.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <AtSign className="size-4" aria-hidden /> {CLINIC.instagramHandle}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow !text-gold-bright">{t('home.hours')}</h2>
          <ul className="mt-4 space-y-2 text-[#d9d2c6]">
            {CLINIC.hours.map((h) => (
              <li key={h.days} className="inline-flex items-center gap-2">
                <Clock className="size-4" aria-hidden /> {h.days}: {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-6 text-xs sm:px-6">
          <span>© {new Date().getFullYear()} Amanda Alves PMU</span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            <TransitionLink
              className="underline underline-offset-2 hover:text-gold-bright"
              to={SITE.privacy}
            >
              {t('common.privacy')}
            </TransitionLink>
            <TransitionLink
              className="underline underline-offset-2 hover:text-gold-bright"
              to={SITE.staff}
            >
              {t('home.staffArea')}
            </TransitionLink>
          </span>
        </p>
      </div>
    </footer>
  );
}

/**
 * Moldura de todas as páginas públicas do site: link para pular ao conteúdo,
 * cabeçalho com o menu, conteúdo, botão do WhatsApp e rodapé.
 */
export function SiteLayout({
  children,
  transparentHeader = false,
  headerHidden = false,
  whatsapp = true,
  mainClassName,
}: {
  children: React.ReactNode;
  transparentHeader?: boolean;
  headerHidden?: boolean;
  whatsapp?: boolean;
  mainClassName?: string;
}) {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a href="#conteudo" className="skip-link">
        {t('common.skipToContent')}
      </a>
      <SiteHeader transparent={transparentHeader} hidden={headerHidden} />
      <main id="conteudo" className={cn('flex-1', mainClassName)}>
        {children}
      </main>
      {whatsapp && <WhatsAppButton phone={CLINIC.whatsapp} />}
      <SiteFooter />
    </div>
  );
}
