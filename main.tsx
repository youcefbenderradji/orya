import { StrictMode, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/manrope';
import '@fontsource/noto-sans-arabic/arabic-400.css';
import { copy, phoneLabels, phones, scents, whatsapp, type Language, type Scent } from './content';
import { useEditorialMotion } from './motion';
import './styles.css';
import { currentRoute, metadata, pagePath, pages, type Page } from './routes';

const preview = typeof window !== 'undefined' && location.protocol === 'file:';
const navLink = (page: Page, lang: Language) => preview ? '?page=' + page + (lang ? '&lang=ar' : '') : pagePath(page, lang);
const sitemapLabel = (lang: Language) => lang ? 'خريطة الموقع' : 'Plan du site';

function navigation(lang: Language): readonly (readonly [Page, string])[] {
  const t = copy[lang];
  return [['accueil', t.home], ['collection', t.collection], ['univers', t.universe], ['contact', t.contact]];
}

const image = (name: string) => `${import.meta.env.VITE_ORYA_BASE_PATH}images/${name}`;
const number = (index: number) => String(index + 1).padStart(2, '0');

function Icon({ name }: { name: 'arrow' | 'down' | 'whatsapp' | 'menu' | 'close' }) {
  const paths = {
    arrow: 'M3 12h17m-6-6 6 6-6 6',
    down: 'M12 3v17m-6-6 6 6 6-6',
    whatsapp: 'M4.1 16.9 3 21l4.2-1.1a9 9 0 1 0-3.1-3z M9 7.5l1.3 2.5-1 1.1c.7 1.5 1.9 2.6 3.5 3.3l1.1-1 2.6 1.2c-.2 1.6-1.5 2.1-2.7 1.8-3.5-.8-6.1-3.4-6.9-6.8-.2-1.1.4-2 2.1-2.1z',
    menu: 'M3 8h18M3 16h18',
    close: 'm5 5 14 14M19 5 5 19',
  };
  return <svg className={`icon icon-${name}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true"><path d={paths[name]} strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Brand({ className = '' }: { className?: string }) {
  return <span className={`brand ${className}`} aria-hidden="true" />;
}

function Bottle({ scent, decorative = false, eager = false }: { scent: Scent; decorative?: boolean; eager?: boolean }) {
  return <span className="bottle" style={{ aspectRatio: scent.aspect }}>
    <img src={image(`${scent.id}-large.webp`)} srcSet={`${image(`${scent.id}-small.webp`)} 240w, ${image(`${scent.id}-large.webp`)} 420w`} sizes="(max-width: 760px) 42vw, 325px" alt={decorative ? '' : `ORYA · ${scent.name} · 45 ml`} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />
  </span>;
}

function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <img className={className} src={image(`${src}-960.webp`)} srcSet={`${image(`${src}-640.webp`)} 640w, ${image(`${src}-960.webp`)} 960w, ${image(`${src}-1600.webp`)} 1600w`} sizes="(max-width: 760px) 100vw, 58vw" alt={alt} loading="lazy" decoding="async" width="960" height="640" />;
}

function OrderLink({ scent, label, className = '' }: { scent?: Scent; label: string; className?: string }) {
  return <a className={`button ${className}`} href={whatsapp(phones[0], scent)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />{label}<Icon name="arrow" /></a>;
}

function Header({ lang, page, scent }: { lang: Language; page: Page; scent: Scent }) {
  const t = copy[lang];
  const [chapter, setChapter] = useState<Page>("accueil");
  const [overStory, setOverStory] = useState(page === "accueil");
  const [open, setOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const darkSurfaces = document.querySelectorAll('.contact-details, footer.footer, .pack-trim');
    const sections = navigation(lang).flatMap(([id]) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });
    const story = sections.find(({ id }) => id === 'accueil')?.element;
    let frame = 0;
    const update = () => {
      frame = 0;
      const headerHeight = document.querySelector('.site-header')?.clientHeight ?? 80;
      const current = sections
        .map(({ id, element }) => ({ id, top: element.getBoundingClientRect().top }))
        .filter(({ top }) => top <= headerHeight + 15)
        .sort((first, second) => second.top - first.top)[0];
      if (page === 'accueil') setChapter(current?.id ?? 'accueil');
      const sampleY = headerHeight / 2;
      setOverDark(Array.from(darkSurfaces).some((surface) => {
        const { top, bottom } = surface.getBoundingClientRect();
        return top <= sampleY && bottom > sampleY;
      }));
      setOverStory((story?.getBoundingClientRect().bottom ?? 0) > headerHeight);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [page, lang]);
  useEffect(() => {
    if (!open) return;
    const close = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  const links = navigation(lang);

  return <header className={`site-header${overStory ? ' is-scent' : ''}${overDark ? ' is-over-dark' : ''}${open ? ' is-expanded' : ''}`} style={{ "--nav-accent": scent.swatch, "--nav-wash": scent.light } as CSSProperties}>
    <div className="nav-shell">
      <a href={navLink("accueil", lang)} className="nav-brand" aria-label="ORYA" onClick={() => setOpen(false)}><Brand /></a>
      <nav className={`main-nav${open ? ' is-open' : ''}`} id="main-navigation" aria-label={lang ? 'التنقل الرئيسي' : 'Navigation principale'}>
        {links.map(([id, label]) => <a key={id} href={page === "accueil" ? "#" + id : navLink(id, lang)} aria-current={page === "accueil" ? id === chapter ? "location" : undefined : id === page ? "page" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="nav-actions">
        <a className="language" href={navLink(page, lang ? 0 : 1)} lang={lang ? 'fr' : 'ar'} hrefLang={lang ? 'fr' : 'ar'} aria-label={lang ? 'Afficher en français' : 'العربية'}>{lang ? 'FR' : 'العربية'}</a>
        <OrderLink label={t.order} className="nav-order" />
        <button ref={toggle} type="button" className="menu-toggle" onClick={() => setOpen(!open)} aria-controls="main-navigation" aria-expanded={open} aria-label={open ? t.close : t.menu}><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </div>
  </header>;
}

function Campaign({ lang }: { lang: Language }) {
  const t = copy[lang];
  return <section className="campaign" aria-labelledby="campaign-title">
    <div className="campaign-image mask-reveal">
      <img src={image('coffrets-960.webp')} srcSet={`${image('coffrets-640.webp')} 640w, ${image('coffrets-960.webp')} 960w, ${image('coffrets-1122.webp')} 1122w`}
        sizes="(max-width: 760px) 100vw, 56vw" alt={t.campaignAlt} width="1122" height="1402" loading="lazy" decoding="async" />
    </div>
    <div className="campaign-panel">
      <div className="campaign-copy reveal">
        <Brand className="campaign-brand" />
        <p className="eyebrow kicker">{t.category} · {lang ? '45 مل' : '45 ml'}</p>
        <h2 id="campaign-title">{t.heroFirst}<br /><em>{t.heroSecond}</em></h2>
        <p className="editorial-body">{t.heroBody}</p>
        <a className="button button-dark" href="#collection">{t.discover}<Icon name="arrow" /></a>
      </div>
    </div>
  </section>;
}

function Intro({ lang, standalone = false }: { lang: Language; standalone?: boolean }) {
  const t = copy[lang];
  const Heading = standalone ? "h1" : "h2";
  return <section className="intro frame" id="univers" aria-labelledby="intro-title">
    <Brand className="intro-brand" />
    <div className="intro-image mask-reveal"><Photo src="ritual" alt={lang ? 'رذاذ عطر في ضوء النافذة' : 'Un nuage de parfum dans la lumière d’une fenêtre'} /></div>
    <div className="intro-copy reveal">
      <p className="eyebrow kicker">{t.introTag}</p>
      <Heading id="intro-title">{t.introFirst}<br /><em>{t.introSecond}</em></Heading>
      <p className="editorial-body">{t.introBody}</p>
      <a className="text-link" href={standalone ? navLink("collection", lang) : "#collection"}>{t.discover}<Icon name="arrow" /></a>
    </div>
    <div className="intro-detail reveal"><Bottle scent={scents[5]} /></div>
  </section>;
}

function scentColors(scent: Scent) {
  return { '--scent-light': scent.light, '--scent-tone': scent.tone, '--scent-swatch': scent.swatch } as CSSProperties;
}

function Collection({ lang, standalone = false }: { lang: Language; standalone?: boolean }) {
  const t = copy[lang];
  const [selected, setSelected] = useState(0);
  const scent = scents[selected];
  const tabList = useRef<HTMLDivElement>(null);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>) {
    const steps: Record<string, number> = { ArrowLeft: lang ? 1 : -1, ArrowRight: lang ? -1 : 1 };
    let next = selected;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = scents.length - 1;
    else if (event.key in steps) next = (selected + steps[event.key] + scents.length) % scents.length;
    else return;
    event.preventDefault();
    setSelected(next);
    tabList.current?.querySelectorAll('button')[next]?.focus();
  }

  return <section className="collection" id="collection" aria-labelledby="collection-title">
    <div className="collection-head frame">
      {standalone ? <h1 id="collection-title">{t.collection}</h1> : <h2 id="collection-title">{t.collection}</h2>}
      <p className="eyebrow">{t.choose}</p>
    </div>
    <div className="collection-tabs frame" role="tablist" aria-label={t.choose} ref={tabList}>
      {scents.map((item, index) => <button key={item.id} id={`tab-${item.id}`} aria-controls="scent-panel" role="tab" tabIndex={selected === index ? 0 : -1} aria-selected={selected === index} onClick={() => setSelected(index)} onKeyDown={moveTab} style={scentColors(item)}>
        <span className="swatch" aria-hidden="true" /><bdi>{item.name}</bdi>
      </button>)}
    </div>
    <div className="scent-panel" id="scent-panel" role="tabpanel" aria-labelledby={`tab-${scent.id}`} style={scentColors(scent)}>
      <div className="scent-inner frame">
        <div className="scent-visual" aria-hidden="true">
          <bdi className="scent-watermark fade-in" key={`watermark-${scent.id}`}>{scent.name}</bdi>
          <div className="scent-bottle fade-in" key={scent.id}><Bottle scent={scent} decorative /></div>
        </div>
        <div className="scent-copy fade-in" key={`copy-${scent.id}`}>
          <p className="eyebrow kicker">{scent.mood[lang]}</p>
          <h3><bdi>{scent.name}</bdi></h3>
          <p className="editorial-body">{scent.description[lang]}</p>
          <p className="size-label eyebrow">{t.category} <span aria-hidden="true">·</span> {lang ? '45 مل' : '45 ml'}</p>
          <OrderLink scent={scent} label={t.orderScent} className="button-dark" />
        </div>
      </div>
    </div>
  </section>;
}

function Story({ lang, selected, setSelected }: { lang: Language; selected: number; setSelected: (index: number) => void }) {
  const t = copy[lang];
  const section = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReduced(motion.matches);
    updateMotion();
    motion.addEventListener('change', updateMotion);
    return () => motion.removeEventListener('change', updateMotion);
  }, []);

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!section.current || !sticky.current) return;
      const bounds = section.current.getBoundingClientRect();
      const travel = bounds.height - sticky.current.offsetHeight;
      const progress = -bounds.top / Math.max(1, travel);
      setSelected(Math.max(0, Math.min(scents.length - 1, Math.floor(progress * scents.length))));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reduced, setSelected]);

  function goTo(index: number) {
    if (reduced || !section.current || !sticky.current) {
      setSelected(index);
      return;
    }
    const bounds = section.current.getBoundingClientRect();
    const travel = bounds.height - sticky.current.offsetHeight;
    window.scrollTo({ top: window.scrollY + bounds.top + ((index + .35) / scents.length) * travel, behavior: 'smooth' });
  }

  const scent = scents[selected];
  return <section className="story" id="accueil" ref={section} aria-labelledby="story-title">
    <div className="story-sticky" ref={sticky} style={scentColors(scent)}>
      <div className="story-frame frame">
        <div className="story-rule" aria-hidden="true" />
        <h1 className="eyebrow story-title" id="story-title"><span className="mini-star" aria-hidden="true">✦</span>{t.chapter}</h1>
        <span className="story-count eyebrow"><bdi dir="ltr">{number(selected)} <span>/</span> 06</bdi></span>
        <div className="story-name fade-in" aria-hidden="true" key={scent.name}><bdi>{scent.name}</bdi></div>
        <div className="story-parallax" aria-hidden="true"><div className="story-bottle fade-in" key={scent.id}><Bottle scent={scent} eager decorative /></div></div>
        <div className="story-meta">
          <div className="story-info" aria-live="polite" aria-atomic="true">
            <h2><bdi>{scent.name}</bdi></h2>
            <p key={scent.mood[0]} className="story-mood fade-in">{scent.mood[lang]}</p>
          </div>
          <a href="#collection" className="text-link story-discover">{t.discover}<Icon name="arrow" /></a>
        </div>
        <div className="story-controls" aria-label={t.chapter}>
          <button type="button" className="story-arrow previous" onClick={() => goTo(selected - 1)} disabled={selected === 0} aria-label={t.previous}><Icon name="arrow" /></button>
          {scents.map((item, index) => <button type="button" className="story-dot" key={item.id} onClick={() => goTo(index)} aria-label={item.name} aria-current={selected === index ? 'step' : undefined}><span /></button>)}
          <button type="button" className="story-arrow" onClick={() => goTo(selected + 1)} disabled={selected === scents.length - 1} aria-label={t.next}><Icon name="arrow" /></button>
        </div>
      </div>
    </div>
  </section>;
}

// Crop dimensions and contours from the original packaging photograph.
const packCrops = {
  'sweet-vanilla': { width: 370, height: 581, polygon: '21.08% 0.00%,93.78% 4.65%,100.00% 9.29%,80.27% 98.97%,76.49% 100.00%,5.68% 95.70%,0.00% 90.71%' },
  'scarlet-fruits': { width: 364, height: 582, polygon: '18.96% 0.00%,94.78% 3.78%,100.00% 8.76%,82.97% 98.97%,80.22% 100.00%,1.92% 95.19%,0.00% 91.07%' },
  'sun-kiss': { width: 361, height: 587, polygon: '18.01% 0.00%,93.91% 3.75%,100.00% 9.37%,86.98% 98.98%,83.66% 100.00%,4.16% 95.91%,0.00% 91.65%' },
  'hanami-bloom': { width: 367, height: 616, polygon: '19.07% 0.00%,93.46% 3.73%,100.00% 8.77%,85.01% 97.24%,81.74% 100.00%,9.54% 95.45%,0.00% 91.88%' },
  'powder-veil': { width: 362, height: 624, polygon: '17.40% 0.00%,93.37% 4.17%,100.00% 8.17%,87.85% 97.28%,84.25% 100.00%,1.10% 94.87%,0.00% 91.35%' },
  'arabian-night': { width: 361, height: 632, polygon: '14.13% 0.00%,91.41% 3.96%,100.00% 7.91%,91.14% 97.63%,87.81% 100.00%,5.82% 96.68%,0.00% 92.56%' },
} as const;

function PackImage({ scent, label }: { scent: Scent; label: string }) {
  const { width, height, polygon } = packCrops[scent.id];

  return <div className="pack-box fade-in" key={scent.id} style={{ aspectRatio: width / height }}>
    <img className="pack-window" src={image(`${scent.id}-pack.webp`)} alt={`${label} · ${scent.name}`} loading="lazy" decoding="async"
      width={width} height={height} style={{ clipPath: `polygon(${polygon})` }} />
  </div>;
}

function Packaging({ lang }: { lang: Language }) {
  const t = copy[lang];
  const [selected, setSelected] = useState(1);
  const scent = scents[selected];
  return <section className="packaging" aria-labelledby="pack-title">
    <div className="pack-trim mask-reveal"><Photo src="portrait" alt={lang ? 'امرأة تستعد لرشّ العطر' : 'Une femme s’apprête à vaporiser du parfum'} /></div>
    <div className="pack-grid frame">
      <div className="pack-copy reveal">
        <p className="eyebrow kicker">{t.details}</p>
        <h2 id="pack-title">{t.packFirst}<br /><em>{t.packSecond}</em></h2>
        <p className="editorial-body">{t.packBody}</p>
      </div>
      <figure className="pack-figure mask-reveal">
        <div className="pack-still" style={scentColors(scent)}>
          <bdi className="pack-watermark" aria-hidden="true">{scent.name}</bdi>
          <div className="pack-bottle fade-in" key={scent.id}><Bottle scent={scent} /></div>
          <PackImage scent={scent} label={t.packImage} />
        </div>
        <figcaption className="pack-caption">
          <span className="eyebrow" aria-live="polite"><bdi>{scent.name}</bdi> <span aria-hidden="true">/</span> {t.packLabel}</span>
          <span className="pack-controls">
            <button type="button" className="story-arrow previous" onClick={() => setSelected((selected + scents.length - 1) % scents.length)} aria-label={t.previous}><Icon name="arrow" /></button>
            <button type="button" className="story-arrow" onClick={() => setSelected((selected + 1) % scents.length)} aria-label={t.next}><Icon name="arrow" /></button>
          </span>
        </figcaption>
      </figure>
    </div>
  </section>;
}

function ContactDetails({ lang, standalone = false }: { lang: Language; standalone?: boolean }) {
  const t = copy[lang];
  const Heading = standalone ? "h1" : "h2";
  return <div id="contact" className="contact-details footer">
    <div className="footer-main frame">
      <div><p className="eyebrow kicker">{t.contact}</p><Heading>{t.footerFirst}<br /><em>{t.footerSecond}</em></Heading></div>
      <div className="footer-contact">
        <p>{t.footerBody}</p>
        {phones.map((phone, index) => <a key={phone} className="footer-phone" href={whatsapp(phone)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /><bdi>{phoneLabels[index]}</bdi><Icon name="arrow" /></a>)}
      </div>
    </div>
  </div>;
}

function Footer({ lang }: { lang: Language }) {
  const t = copy[lang];
  return <footer className="footer">
    <div className="footer-end frame">
      <a className="footer-brand" href={navLink("accueil", lang)} aria-label="ORYA"><Brand /></a>
      <small>© <bdi>EURL LABO ORYA COMPANY</bdi></small>
      <a className="footer-sitemap" href={navLink("plan", lang)}>{sitemapLabel(lang)}</a>
      <a className="back-top" href="#top">{t.back}<Icon name="down" /></a>
    </div>
  </footer>;
}

function SiteMap({ lang }: { lang: Language }) {
  const Heading = 'h1';
  return <section id="plan" className="frame site-map">
    <Heading>{sitemapLabel(lang)}</Heading>
    <nav aria-label={sitemapLabel(lang)}>
      {navigation(lang).map(([page, label]) => <a key={page} href={navLink(page, lang)}>{label}<Icon name="arrow" /></a>)}
    </nav>
  </section>;
}

export function App({ initialLanguage = 0, page = 'accueil' }: { initialLanguage?: Language; page?: Page }) {
  const root = useRef<HTMLDivElement>(null);
  const lang = initialLanguage;
  const [chapterScent, setChapterScent] = useState(0);
  const t = copy[lang];
  useEditorialMotion(root);

  useEffect(() => {
    document.documentElement.lang = lang ? 'ar' : 'fr';
    document.documentElement.dir = lang ? 'rtl' : 'ltr';
    document.title = metadata[page][lang][0];
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata[page][lang][1]);
  }, [lang, page]);

  return <div ref={root} id="top" className={page === 'accueil' ? '' : 'inner-page'}>
    <a className="skip-link" href="#content">{t.skip}</a>
    <Header lang={lang} page={page} scent={scents[chapterScent]} />
    <main id="content">
      {page === 'accueil' && <><Story lang={lang} selected={chapterScent} setSelected={setChapterScent} /><Campaign lang={lang} /></>}
      {(page === 'accueil' || page === 'univers') && <Intro lang={lang} standalone={page === 'univers'} />}
      {(page === 'accueil' || page === 'collection') && <Collection lang={lang} standalone={page === 'collection'} />}
      {(page === 'accueil' || page === 'univers') && <Packaging lang={lang} />}
      {(page === 'accueil' || page === 'contact') && <ContactDetails lang={lang} standalone={page === 'contact'} />}
      {(page === 'plan') && <SiteMap lang={lang} />}
    </main>
    <Footer lang={lang} />
    <a className="floating-order" href={whatsapp(phones[0])} target="_blank" rel="noopener noreferrer" aria-label={t.orderScent}><Icon name="whatsapp" /></a>
  </div>;
}

export { currentRoute, metadata, pagePath, pages } from './routes';

if (typeof document !== 'undefined') {
  const mount = document.getElementById('root')!;
  const query = new URLSearchParams(location.search);
  const { page, lang } = preview
    ? { page: pages.find((item) => item === query.get('page')) ?? 'accueil', lang: (query.get('lang') === 'ar' ? 1 : 0) as Language }
    : currentRoute(location.pathname);
  const app = <StrictMode><App page={page} initialLanguage={lang} /></StrictMode>;
  if (mount.hasChildNodes()) hydrateRoot(mount, app);
  else createRoot(mount).render(app);
}
