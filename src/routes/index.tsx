import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { LocaleProvider, useLocale } from "@/i18n/LocaleContext";
import type { Locale } from "@/i18n/translations";
import { useReveal } from "@/hooks/use-reveal";

import heroCosmos from "@/assets/hero-cosmos.jpg";
import manifestEye from "@/assets/manifest-eye.jpg";
import erasSplit from "@/assets/eras-split.jpg";
import instructorImg from "@/assets/instructor.jpg";
import pillarsImg from "@/assets/pillars.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "XR Creator — From viewer to AI creator" },
      { name: "description", content: "Four free live sessions to turn your taste for the internet into a monetizable audiovisual AI skill." },
      { property: "og:title", content: "XR Creator — From viewer to AI creator" },
      { property: "og:description", content: "Four free live sessions to turn your taste for the internet into a monetizable audiovisual AI skill." },
    ],
  }),
  component: () => (
    <LocaleProvider>
      <Home />
    </LocaleProvider>
  ),
});

function LangToggle() {
  const { locale, setLocale } = useLocale();
  const Btn = ({ code, label }: { code: Locale; label: string }) => (
    <button
      type="button"
      onClick={() => setLocale(code)}
      className={`px-2 py-1 text-[11px] font-mono tracking-wider transition-colors ${
        locale === code ? "text-foreground bg-foreground/10" : "text-muted-foreground hover:text-foreground"
      }`}
      aria-pressed={locale === code}
    >
      {label}
    </button>
  );
  return (
    <div className="flex items-center border border-border/60 rounded-sm overflow-hidden">
      <Btn code="en" label="EN" />
      <Btn code="es" label="ES" />
    </div>
  );
}

function Nav() {
  const { t } = useLocale();
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-12 flex items-center justify-between text-[11px] font-mono tracking-wider uppercase">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-accent-pink/60 text-accent-pink rounded-sm">
            <span className="size-1.5 rounded-full bg-accent-pink animate-pulse" />REC
          </span>
          <span className="hidden sm:inline text-muted-foreground">{t.nav.status}</span>
        </div>
        <div className="flex items-center gap-3 sm:gap-5">
          <span className="hidden md:inline px-2 py-0.5 border border-accent-cyan/60 text-accent-cyan rounded-sm">{t.nav.cta}</span>
          <span className="hidden lg:inline text-muted-foreground">/ {t.nav.sessions}</span>
          <span className="hidden lg:inline text-muted-foreground">/ {t.nav.seats}</span>
          <LangToggle />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const { t } = useLocale();
  return (
    <section className="relative overflow-hidden min-h-[88svh] flex items-center pt-24 pb-16">
      <img
        src={heroCosmos}
        alt=""
        width={1600}
        height={1024}
        className="absolute inset-0 size-full object-cover opacity-70 float-slow"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
      <div className="scanline" />
      {/* Floating orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 size-[420px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-accent-pink), transparent 60%)" }} />
      <div className="pointer-events-none absolute -bottom-32 -right-20 size-[480px] rounded-full opacity-30 blur-3xl float-slow"
        style={{ background: "radial-gradient(circle, var(--color-accent-cyan), transparent 60%)" }} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 w-full">
        <div className="flex flex-col gap-6 max-w-3xl reveal">
          <div className="flex items-center gap-3 text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-muted-foreground">
            <span className="text-accent-cyan blink-caret">XR · 001</span>
            <span>/ Pablo Prompt</span>
          </div>
          <div className="inline-flex w-fit items-center gap-2 border border-accent-pink/50 px-3 py-1.5 rounded-sm text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-accent-pink pulse-ring">
            ▶ {t.hero.meta}
          </div>
          <h1 className="font-display font-black leading-[0.95] tracking-tight text-[2.75rem] sm:text-6xl lg:text-7xl">
            <span className="block text-foreground">{t.hero.title1}</span>
            <span className="block">
              <span className="text-foreground">{t.hero.title2} </span>
              <span className="gradient-text-anim">{t.hero.title3}</span>
            </span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">{t.hero.sub}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#register"
              className="group inline-flex items-center gap-2 bg-accent-pink text-background px-5 py-3 text-sm font-mono uppercase tracking-wider rounded-sm hover:bg-accent-pink/90 transition-colors shimmer glow-pink"
            >
              {t.hero.cta}
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">{t.hero.meta2}</span>
          </div>
        </div>
        <div className="absolute right-5 sm:right-8 bottom-6 text-[10px] font-mono uppercase tracking-widest text-muted-foreground hidden md:block animate-pulse">
          ↓ {t.hero.scroll}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="flex flex-col gap-3 mb-10">
      <span className="text-[11px] font-mono uppercase tracking-widest text-accent-cyan">{tag}</span>
      <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground max-w-3xl leading-[1.05]">
        {title}
      </h2>
    </div>
  );
}

function Insight() {
  const { t } = useLocale();
  return (
    <section className="border-t border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeader tag={t.insight.tag} title={t.insight.title} />
          <div className="space-y-4 text-muted-foreground text-base leading-relaxed max-w-xl">
            <p>{t.insight.p1}</p>
            <p className="text-foreground">{t.insight.p2}</p>
          </div>
        </div>
        <figure className="relative reveal">
          <div className="aspect-[4/3] overflow-hidden rounded-sm border border-border/60 lift">
            <img src={manifestEye} alt="" width={1280} height={896} loading="lazy" className="size-full object-cover img-zoom" />
          </div>
          <figcaption className="mt-3 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            {t.insight.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Eras() {
  const { t } = useLocale();
  return (
    <section className="border-t border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader tag={t.eras.tag} title={t.eras.title} />
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed mb-10">{t.eras.lead}</p>
        <div className="aspect-[16/8] overflow-hidden rounded-sm border border-border/60 mb-10 max-h-[420px] lift reveal">
          <img src={erasSplit} alt="" width={1280} height={768} loading="lazy" className="size-full object-cover img-zoom" />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { label: t.eras.era1Label, title: t.eras.era1Title, body: t.eras.era1Body, accent: "text-accent-pink" },
            { label: t.eras.era2Label, title: t.eras.era2Title, body: t.eras.era2Body, accent: "text-accent-cyan" },
          ].map((e) => (
            <div key={e.label} className="border-t border-border/40 pt-6 reveal">
              <span className={`text-[11px] font-mono uppercase tracking-widest ${e.accent}`}>{e.label}</span>
              <h3 className="font-display font-semibold text-xl sm:text-2xl text-foreground mt-3 leading-snug">{e.title}</h3>
              <p className="text-muted-foreground mt-3 leading-relaxed text-sm">{e.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Market() {
  const { t } = useLocale();
  return (
    <section className="border-t border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader tag={t.market.tag} title={t.market.title} />
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed mb-10">{t.market.lead}</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-border/40 border border-border/40 rounded-sm overflow-hidden">
          {t.market.items.map((label, i) => (
            <div key={label} className="bg-background p-5 sm:p-6 flex flex-col gap-3 min-h-[140px] hover:bg-card transition-colors lift reveal">
              <span className="text-[11px] font-mono uppercase tracking-widest text-accent-cyan">// {String(i + 1).padStart(2, "0")}</span>
              <span className="text-sm sm:text-base text-foreground font-medium leading-snug">{label}</span>
            </div>
          ))}
        </div>
        <p className="mt-8 text-foreground text-base sm:text-lg max-w-2xl font-display">{t.market.footnote}</p>
      </div>
    </section>
  );
}

function Trap() {
  const { t } = useLocale();
  return (
    <section className="border-t border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader tag={t.trap.tag} title={t.trap.title} />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border/40 border border-border/40 rounded-sm overflow-hidden mt-6">
          {t.trap.cols.map((c) => (
            <div key={c.k} className="bg-background p-6 flex flex-col gap-3 lift reveal">
              <span className="text-[11px] font-mono uppercase tracking-widest text-accent-pink">// {c.k}</span>
              <p className="text-sm text-foreground leading-relaxed">{c.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Method() {
  const { t } = useLocale();
  return (
    <section className="border-t border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader tag={t.method.tag} title={t.method.title} />
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed mb-10">{t.method.lead}</p>
        <div className="aspect-[16/8] overflow-hidden rounded-sm border border-border/60 mb-10 max-h-[360px] lift reveal">
          <img src={pillarsImg} alt="" width={1280} height={768} loading="lazy" className="size-full object-cover img-zoom" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {t.method.layers.map((l) => (
            <div key={l.n} className="border border-border/60 rounded-sm p-6 bg-card/40 flex flex-col gap-4 lift reveal">
              <div className="flex items-baseline justify-between">
                <span className="font-display font-black text-4xl bg-gradient-to-br from-accent-pink to-accent-cyan bg-clip-text text-transparent">{l.n}</span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Capa · 0{l.n === "I" ? "1" : l.n === "II" ? "2" : "3"}</span>
              </div>
              <h3 className="font-display font-semibold text-xl text-foreground">{l.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{l.body}</p>
              <ul className="mt-2 space-y-1.5">
                {l.bullets.map((b) => (
                  <li key={b} className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <span className="text-accent-cyan">·</span>{b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sessions() {
  const { t } = useLocale();
  return (
    <section className="border-t border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader tag={t.sessions.tag} title={t.sessions.title} />
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed mb-10">{t.sessions.lead}</p>
        <div className="space-y-px bg-border/40 border border-border/40 rounded-sm overflow-hidden">
          {t.sessions.items.map((s) => (
            <article key={s.n} className="relative bg-background p-6 sm:p-8 grid sm:grid-cols-[auto_140px_1fr] gap-4 sm:gap-8 items-start hover:bg-card/60 transition-colors reveal group">
              <span aria-hidden className="hidden sm:block absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-accent-pink to-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="font-display font-black text-3xl sm:text-4xl bg-gradient-to-br from-accent-pink to-accent-violet bg-clip-text text-transparent">{s.n}</span>
              <span className="text-[11px] font-mono uppercase tracking-widest text-accent-cyan">{s.kind}</span>
              <div>
                <h3 className="font-display font-semibold text-lg sm:text-xl text-foreground leading-snug">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Instructor() {
  const { t } = useLocale();
  return (
    <section className="border-t border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-[360px_1fr] gap-10 lg:gap-16 items-start">
        <div className="reveal">
          <div className="aspect-[4/5] overflow-hidden rounded-sm border border-border/60 max-w-sm lift">
            <img src={instructorImg} alt={t.instructor.name} width={1024} height={1280} loading="lazy" className="size-full object-cover img-zoom" />
          </div>
          <div className="mt-4 flex flex-col gap-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-accent-pink">{t.instructor.tag}</span>
            <span className="font-display font-bold text-foreground">{t.instructor.name}</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">{t.instructor.role}</span>
          </div>
        </div>
        <div>
          <SectionHeader tag={t.instructor.tag} title={t.instructor.title} />
          <div className="space-y-4 text-muted-foreground text-base leading-relaxed max-w-2xl">
            <p>{t.instructor.p1}</p>
            <p>{t.instructor.p2}</p>
          </div>
          <blockquote className="border-l-2 border-accent-pink pl-4 mt-6 text-foreground font-display text-lg italic">
            "{t.instructor.quote}"
          </blockquote>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/40 border border-border/40 rounded-sm overflow-hidden mt-10">
            {t.instructor.stats.map((s) => (
              <div key={s.k} className="bg-background p-4">
                <dt className="text-[10px] font-mono uppercase tracking-widest text-accent-cyan">// {s.k}</dt>
                <dd className="mt-2 text-sm text-foreground font-medium">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Fit() {
  const { t } = useLocale();
  return (
    <section className="border-t border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader tag={t.fit.tag} title={t.fit.title} />
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="border border-accent-cyan/40 rounded-sm p-6 bg-card/40 lift reveal">
            <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="text-accent-cyan">✓</span>{t.fit.forYou}
            </h3>
            <ul className="space-y-3">
              {t.fit.forYouList.map((i) => (
                <li key={i} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                  <span className="text-accent-cyan mt-1">·</span>{i}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-border/60 rounded-sm p-6 bg-card/40 lift reveal">
            <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="text-accent-pink">✗</span>{t.fit.notForYou}
            </h3>
            <ul className="space-y-3">
              {t.fit.notForYouList.map((i) => (
                <li key={i} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                  <span className="text-accent-pink mt-1">·</span>{i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Register() {
  const { t } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <section id="register" className="relative border-t border-border/40 py-24 sm:py-32 overflow-hidden">
      <img src={heroCosmos} alt="" width={1600} height={1024} loading="lazy" className="absolute inset-0 size-full object-cover opacity-40 float-slow" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
      <div className="scanline" />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center reveal">
        <span className="text-[11px] font-mono uppercase tracking-widest text-accent-cyan">{t.register.tag}</span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground mt-4 leading-[1.05]">
          {t.register.title}
        </h2>
        <p className="text-muted-foreground mt-5 text-base leading-relaxed max-w-xl mx-auto">{t.register.lead}</p>

        {submitted ? (
          <div className="mt-10 inline-flex items-center gap-2 border border-accent-cyan/60 px-5 py-3 text-accent-cyan font-mono text-sm uppercase tracking-wider rounded-sm animate-scale-in">
            ✓ {t.register.success}
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-3 max-w-md mx-auto text-left">
            <input
              required
              type="text"
              placeholder={t.register.name}
              className="bg-background/60 border border-border/60 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-accent-cyan transition-colors text-foreground placeholder:text-muted-foreground"
            />
            <input
              required
              type="email"
              placeholder={t.register.email}
              className="bg-background/60 border border-border/60 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-accent-cyan transition-colors text-foreground placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="bg-accent-pink text-background px-5 py-3 text-sm font-mono uppercase tracking-wider rounded-sm hover:bg-accent-pink/90 transition-colors mt-2 shimmer glow-pink"
            >
              {t.register.submit} →
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLocale();
  return (
    <footer className="border-t border-border/40 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
        <span>✦ XR Creator · v.001</span>
        <span>© {new Date().getFullYear()} · {t.footer.rights}</span>
        <div className="flex items-center gap-3">
          <span>{t.footer.lang}:</span>
          <LangToggle />
        </div>
      </div>
    </footer>
  );
}

function Home() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Insight />
        <Eras />
        <Market />
        <Trap />
        <Method />
        <Sessions />
        <Instructor />
        <Fit />
        <Register />
      </main>
      <Footer />
    </div>
  );
}
