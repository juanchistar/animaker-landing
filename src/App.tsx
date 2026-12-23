import { useState } from 'react';
import { CONFIG } from './config';
import { useLang } from './i18n';
import { MatrixTrailHeroPreview } from './MatrixTrailHeroPreview';
import { PromoVideoView } from './PromoVideoView';

const SECTOR_COLORS = [
  'from-sky-300/40 to-cyan-500/20',
  'from-emerald-300/40 to-green-600/20',
  'from-orange-400/40 to-red-600/20',
  'from-amber-200/40 to-yellow-500/20',
  'from-fuchsia-300/40 to-cyan-300/20',
  'from-lime-400/30 to-purple-700/30',
  'from-blue-100/40 to-sky-400/20',
  'from-yellow-300/40 to-violet-600/20',
  'from-purple-600/40 to-rose-900/40',
];

const RES = [
  { img: 'mana-3d.jpg', dot: 'bg-cyan-glow', c: 'text-cyan-glow', b: 'hover:border-cyan-glow/60 hover:shadow-glow' },
  { img: 'forge-3d.jpg', dot: 'bg-orange-300', c: 'text-orange-300', b: 'hover:border-orange-300/60' },
  { img: 'spirit-3d.jpg', dot: 'bg-violetx', c: 'text-violetx', b: 'hover:border-violetx/60' },
  { img: 'dominion-3d.jpg', dot: 'bg-gold', c: 'text-gold', b: 'hover:border-gold/60' },
  { img: 'essence-3d.webp', dot: 'bg-sakura', c: 'text-sakura', b: 'hover:border-sakura/60 hover:shadow-pink' },
];

function StatusBadge() {
  const { t } = useLang();
  const live = CONFIG.gameStatus === 'season1';
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${live ? 'border-emerald-400/40 text-emerald-300 bg-emerald-400/10' : 'border-gold/40 text-gold bg-gold/10'}`}>
      <span className={`h-2 w-2 rounded-full animate-pulse ${live ? 'bg-emerald-400' : 'bg-gold'}`} />
      {live ? t.status.season1 : t.status.early}
    </span>
  );
}

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex rounded-lg border border-white/10 bg-white/5 p-0.5 text-xs font-semibold">
      {(['en', 'es'] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
          className={`rounded-md px-2.5 py-1 uppercase transition ${lang === l ? 'bg-cyan-glow text-night-950' : 'text-slate-300 hover:text-white'}`}>
          {l}
        </button>
      ))}
    </div>
  );
}

function Navbar({ pureBlack = false }: { pureBlack?: boolean }) {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const links = [['#world', t.nav.world], ['#resources', t.nav.resources], ['#ecosystem', t.nav.ecosystem]];
  return (
    <header className={pureBlack ? 'sticky top-0 z-50 bg-black' : 'sticky top-0 z-50 border-b border-white/5 bg-night-950/75 backdrop-blur-lg'}>
      <nav className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2">
          <img src={CONFIG.logo} alt="AniMaker" className="logo-blend h-10 w-auto object-contain" />
          {pureBlack ? (
            <span className="font-display text-lg font-extrabold">
              {'ANIMAKER'.split('').map((ch, i) => (
                <span key={i} className="nav-brand-char text-grad" style={{ animationDelay: `${i * 55}ms` }}>{ch}</span>
              ))}
            </span>
          ) : (
            <span className="font-display text-lg font-extrabold text-grad">ANIMAKER</span>
          )}
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {!pureBlack && links.map(([h, l]) => <a key={h} href={h} className="nav-link">{l}</a>)}
          <a href={CONFIG.blockmakerUrl} target="_blank" rel="noreferrer" className="nav-link">blockmaker.xyz</a>
          <a href={CONFIG.appUrl} target="_blank" rel="noreferrer" className="nav-link">app.blockmaker.xyz</a>
        </div>
        <div className="flex items-center gap-3">
          <LangSwitch />
          {pureBlack ? (
            <div className="group relative hidden sm:inline-flex">
              <button type="button" className="btn-primary !px-4 !py-2 text-sm">{t.nav.play}</button>
              <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium tracking-wider text-slate-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                {lang === 'es' ? 'Próximamente' : 'Coming soon'}
              </span>
            </div>
          ) : (
            <a href={CONFIG.playUrl} className="btn-primary hidden !px-4 !py-2 text-sm sm:inline-flex">{t.nav.play}</a>
          )}
          <button className="md:hidden text-2xl text-slate-200" onClick={() => setOpen(!open)} aria-label="Menu"><span className="relative block h-4 w-6"><span className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition ${open ? 'translate-y-[7px] rotate-45' : ''}`} /><span className={`absolute left-0 top-[7px] h-0.5 w-6 bg-current transition ${open ? 'opacity-0' : ''}`} /><span className={`absolute left-0 top-[14px] h-0.5 w-6 bg-current transition ${open ? '-translate-y-[7px] -rotate-45' : ''}`} /></span></button>
        </div>
      </nav>
      {open && (
        <div className="container-x flex flex-col gap-3 pb-5 md:hidden">
          {!pureBlack && links.map(([h, l]) => <a key={h} href={h} onClick={() => setOpen(false)} className="nav-link w-fit">{l}</a>)}
          <a href={CONFIG.blockmakerUrl} target="_blank" rel="noreferrer" className="nav-link w-fit">blockmaker.xyz</a>
          <a href={CONFIG.appUrl} target="_blank" rel="noreferrer" className="nav-link w-fit">app.blockmaker.xyz</a>
          {pureBlack ? (
            <div className="flex flex-col items-center gap-1">
              <button type="button" className="btn-primary w-full">{t.nav.play}</button>
              <span className="text-[11px] font-medium tracking-wider text-slate-400">
                {lang === 'es' ? 'Próximamente' : 'Coming soon'}
              </span>
            </div>
          ) : (
            <a href={CONFIG.playUrl} className="btn-primary">{t.nav.play}</a>
          )}
        </div>
      )}
    </header>
  );
}

function Showcase() {
  const { t } = useLang();
  const cards = [
    { src: '/assets/santuario-3d.jpg', alt: t.hero.showSanctuary, label: t.hero.showSanctuary, labelCls: 'eyebrow', right: <StatusBadge />, frame: 'shadow-glow hover:border-cyan-glow/40' },
    { src: '/assets/megamapa-aethelgard.jpg', alt: t.hero.showMap, label: t.hero.showMap, labelCls: 'eyebrow !text-sakura', right: <span className="font-mono text-xs text-slate-400">X:512 · Y:384</span>, frame: 'shadow-pink hover:border-sakura/40' },
  ];
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {cards.map((c) => (
        <figure key={c.src} className={`glass p-4 transition sm:p-5 ${c.frame}`}>
          <figcaption className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className={c.labelCls}>{c.label}</span>{c.right}
          </figcaption>
          <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-night-900 ring-1 ring-inset ring-white/5">
            <img src={c.src} alt={c.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night-950/40 via-transparent to-transparent" />
          </div>
        </figure>
      ))}
    </div>
  );
}

function AssembledLogo() {
  return (
    <div className="flex w-full flex-col items-center">
      <div className="logo-stage relative w-full max-w-[340px] sm:max-w-[520px] lg:max-w-[640px]">
        <img src={CONFIG.logo} alt="AniMaker logo" draggable={false} className="logo-full block h-auto w-full select-none" />
        <div className="logo-flash" aria-hidden />
        {/* loading line over the logo's own glow line */}
        <div className="logo-loader" aria-hidden><span className="logo-loader-fill" /><span className="logo-loader-dot" /></div>
      </div>
    </div>
  );
}
function Hero() {
  const { t } = useLang();
  return (
    <>
      <section id="top" className="container-x flex flex-col items-center pb-16 pt-10 text-center sm:pt-14 lg:pb-20">
        {/* Large centered logo — nothing overlaps it */}
        <AssembledLogo />

        <h1 className="relative z-10 mt-6 max-w-4xl font-display text-3xl font-extrabold leading-tight text-white sm:mt-8 sm:text-5xl lg:text-6xl">
          {t.hero.title1} <span className="text-grad">{t.hero.title2}</span>
        </h1>

        <p className="relative z-10 mt-5 max-w-2xl text-base text-slate-300 sm:text-lg">{t.hero.sub}</p>

        <div className="relative z-10 mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a href={CONFIG.playUrl} className="btn-primary">{t.hero.ctaPlay}</a>
          <a href="#world" className="btn-ghost">{t.hero.ctaExplore}</a>
        </div>

        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full border border-cyan-glow/30 bg-cyan-glow/10 px-3 py-1 text-xs font-semibold text-cyan-glow">{t.hero.badge}</span>
          <StatusBadge />
        </div>

        <dl className="mt-10 grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
          {t.hero.stats.map(([v, l]) => (
            <div key={l} className="glass px-3 py-3 text-center">
              <dt className="font-display text-2xl font-extrabold text-gold">{v}</dt>
              <dd className="text-xs text-slate-400">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Showcase in normal flow, below the hero */}
      <section className="container-x pb-8">
        <div className="mx-auto max-w-6xl"><Showcase /></div>
      </section>
    </>
  );
}

function World() {
  const { t } = useLang();
  const w = t.world;
  const feats = [['01', w.sanctuaryTitle, w.sanctuaryText], ['02', w.mapTitle, w.mapText], ['03', w.alliancesTitle, w.alliancesText], ['04', w.progressionTitle, w.progressionText]];
  return (
    <section id="world" className="container-x scroll-mt-20 py-20">
      <p className="eyebrow">{w.eyebrow}</p>
      <h2 className="h2 mt-2 max-w-3xl">{w.title}</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {feats.map(([i, h, p]) => (
          <div key={h} className="glass p-6 transition hover:border-cyan-glow/40">
            <div className="font-display text-sm font-bold text-grad">{i}</div><div className="mt-2 h-px w-10 bg-gradient-to-r from-cyan-glow to-transparent" />
            <h3 className="mt-3 font-semibold text-white">{h}</h3>
            <p className="mt-2 text-sm text-slate-400">{p}</p>
          </div>
        ))}
      </div>
      <h3 className="mt-16 font-display text-2xl font-bold text-white">{w.sectorsTitle}</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {w.sectors.map(([n, d], i) => (
          <div key={n} className={`group relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${SECTOR_COLORS[i]} shadow-lg shadow-black/40 transition hover:-translate-y-1 hover:border-cyan-glow/40`}>
            <img src={`/assets/sectors/sector-${String(i + 1).padStart(2, '0')}.jpg`} alt={n} loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night-950/95 via-night-950/45 to-night-950/5" />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-4 sm:p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-night-950/60 font-display text-lg font-bold text-cyan-glow backdrop-blur-sm">{String(i + 1).padStart(2, '0')}</span>
              <div className="min-w-0 [text-shadow:0_2px_8px_rgba(0,0,0,.8)]">
                <p className="font-mono text-[11px] tracking-wider text-cyan-glow/90">SECTOR {String(i + 1).padStart(2, '0')}</p>
                <h4 className="truncate font-semibold text-white">{n}</h4>
                <p className="text-sm text-slate-200">{d}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Resources() {
  const { t } = useLang();
  const r = t.resources;
  return (
    <section id="resources" className="scroll-mt-20 border-y border-white/5 bg-night-900/50 py-20">
      <div className="container-x">
        <p className="eyebrow !text-gold">{r.eyebrow}</p>
        <h2 className="h2 mt-2">{r.title}</h2>
        <p className="mt-3 max-w-2xl text-slate-400">{r.sub}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {r.items.map(([n, d], i) => (
            <div key={n} className={`glass group flex flex-col overflow-hidden text-center transition hover:-translate-y-1 ${RES[i].b}`}>
              <div className="relative aspect-square w-full overflow-hidden bg-night-900">
                <img src={`/assets/resources/${RES[i].img}`} alt={n} loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-night-800 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col items-center px-5 pb-6 pt-3">
                <div className="flex items-center justify-center gap-2"><span className={`h-2.5 w-2.5 rounded-full ${RES[i].dot} shadow-[0_0_12px_currentColor] ${RES[i].c}`} /><span className="font-display text-xs font-bold text-slate-500">0{i + 1}</span></div>
                <h3 className={`mt-3 font-semibold ${RES[i].c}`}>{n}</h3>
                <p className="mt-2 text-sm text-slate-400">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ecosystem() {
  const { t } = useLang();
  const e = t.eco;
  const accents = ['text-cyan-glow border-cyan-glow/40', 'text-violetx border-violetx/40', 'text-gold border-gold/40'];
  return (
    <section id="ecosystem" className="container-x scroll-mt-20 py-20">
      <p className="eyebrow !text-sakura">{e.eyebrow}</p>
      <h2 className="h2 mt-2">{e.title}</h2>
      <p className="mt-3 max-w-2xl text-slate-400">{e.sub}</p>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {e.steps.map(([brand, h, p, link], i) => (
          <div key={brand} className="glass relative p-7">
            <span className={`inline-block rounded-full border px-3 py-1 font-display text-xs font-bold ${accents[i]}`}>0{i + 1} · {brand}</span>
            <h3 className="mt-4 text-xl font-semibold text-white">{h}</h3>
            <p className="mt-2 text-sm text-slate-400">{p}</p>
            {link && <a href={`https://${link}`} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-semibold text-cyan-glow hover:underline">{link}</a>}
            {i < 2 && <span className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 h-px w-8 bg-gradient-to-r from-violetx to-sakura lg:block" />}
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  const { t } = useLang();
  return (
    <section className="container-x pb-20">
      <div className="glass relative overflow-hidden p-10 text-center shadow-glow sm:p-16">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-violetx/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-sakura/20 blur-3xl" />
        <div className="relative">
          <StatusBadge />
          <h2 className="h2 mt-4">{t.cta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">{t.cta.sub}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={CONFIG.playUrl} className="btn-primary">{t.cta.play}</a>
            <a href={CONFIG.blockmakerUrl} target="_blank" rel="noreferrer" className="btn-ghost">{t.cta.blockmaker}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ hideTagline = false, pureBlack = false }: { hideTagline?: boolean; pureBlack?: boolean }) {
  const { t } = useLang();
  const links = pureBlack
    ? [
        ['blockmaker.xyz', CONFIG.blockmakerUrl],
        ['app.blockmaker.xyz', CONFIG.appUrl],
        ['pay.blockmaker.xyz', CONFIG.paymakerUrl],
      ]
    : [
        ['play.blockmaker.xyz', CONFIG.playUrl],
        ['blockmaker.xyz', CONFIG.blockmakerUrl],
        ['app.blockmaker.xyz', CONFIG.appUrl],
        ['pay.blockmaker.xyz', CONFIG.paymakerUrl],
      ];
  return (
    <footer className={pureBlack ? 'bg-black' : 'border-t border-white/5 bg-night-950'}>
      <div className="container-x grid gap-10 py-12 md:grid-cols-3">
        <div>
          <img src={CONFIG.logo} alt="AniMaker" className="logo-blend h-20 w-auto object-contain" />
          {!hideTagline && <p className="mt-3 text-sm text-slate-400">{t.footer.tagline}</p>}
        </div>
        <div>
          <h4 className="font-semibold text-white">{t.footer.links}</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-glow">{l}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">{t.footer.contact}</h4>
          <a href={`mailto:${CONFIG.contactEmail}`} className="mt-3 block text-sm text-slate-400 hover:text-sakura">{CONFIG.contactEmail}</a>
          <div className="mt-4"><LangSwitch /></div>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} AniMaker · {t.footer.part} {t.footer.rights}
      </div>
    </footer>
  );
}

export default function App() {
  const path = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : '';
  if (path === '/promo-video') {
    return <PromoVideoView />;
  }
  if (path === '/preview-matrix-trail') {
    window.history.replaceState(null, '', '/');
  }

  return (
    <>
      <Navbar pureBlack />
      <main>
        <MatrixTrailHeroPreview />
      </main>
      <Footer hideTagline pureBlack />
    </>
  );
}
