"use client";

import { useEffect } from "react";
import Clip from "./Clip";
import { useLang } from "./prefs";
import { COPY, PROFILE, PROJECTS, type Lang, type Project } from "@/content/site";

export default function Portfolio() {
  const [lang, choose] = useLang();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (k: keyof typeof COPY) => COPY[k][lang];

  return (
    <div className="lg:grid lg:grid-cols-12">
      <a
        href="#work"
        className="fixed left-4 top-4 z-50 -translate-y-24 rounded bg-chalk px-4 py-2 text-night focus:translate-y-0"
      >
        {t("skip")}
      </a>

      {/* identity: sticky on large screens */}
      <aside className="flex flex-col px-6 pt-6 sm:px-10 lg:sticky lg:top-0 lg:col-span-5 lg:h-svh lg:justify-between lg:px-12 lg:py-10">
        <header className="flex items-center justify-between">
          <a href="#" className="text-[1.0625rem] font-medium tracking-[-0.01em]">
            {PROFILE.name}
          </a>
          <LangToggle lang={lang} onChange={choose} label={t("langLabel")} />
        </header>

        <div className="pb-14 pt-24 sm:pt-32 lg:py-0">
          <h1 className="rise max-w-[13ch] text-[clamp(2.5rem,3.9vw,4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            {t("statement")}
          </h1>
          <p className="rise mt-7 max-w-[34rem] text-[1.0625rem] text-ash [animation-delay:120ms]">{t("intro")}</p>
        </div>

        <div className="hidden lg:block">
          <Contact t={t} />
        </div>
      </aside>

      {/* the work */}
      <main id="work" className="px-6 sm:px-10 lg:col-span-7 lg:px-12 lg:py-10">
        <h2 className="flex h-[1.7rem] items-center justify-between text-[0.9375rem] text-ash">
          <span>{t("work")}</span>
          <span className="tabular-nums">{String(PROJECTS.length).padStart(2, "0")}</span>
        </h2>
        <div className="mt-4">
          {PROJECTS.map((p) => (
            <ProjectEntry key={p.slug} p={p} lang={lang} t={t} />
          ))}
        </div>
      </main>

      <div className="border-t border-rule px-6 py-14 sm:px-10 lg:hidden">
        <Contact t={t} />
      </div>
    </div>
  );
}

type T = (k: keyof typeof COPY) => string;

function ProjectEntry({ p, lang, t }: { p: Project; lang: Lang; t: T }) {
  return (
    <article
      id={p.slug}
      aria-labelledby={`${p.slug}-name`}
      className="grid gap-x-10 gap-y-8 border-t border-rule py-10 sm:grid-cols-[minmax(0,19rem)_1fr] sm:items-end lg:py-14"
    >
      <Clip
        src={p.video}
        poster={p.poster}
        label={`${t("videoOf")} ${p.name}`}
        labels={{ soundOn: t("soundOn"), soundOff: t("soundOff"), play: t("play"), pause: t("pause") }}
      />

      <div className="sm:pb-[6%]">
        <div className="flex items-baseline justify-between gap-6">
          <h3 id={`${p.slug}-name`} className="flex items-center gap-3 text-[1.875rem] font-medium leading-none tracking-[-0.025em]">
            <span className="inline-block size-2.5 shrink-0 rounded-full" style={{ background: p.accent }} aria-hidden="true" />
            {p.name}
          </h3>
          <span className="text-[0.9375rem] tabular-nums text-ash">{p.year}</span>
        </div>
        <p className="mt-2 text-[0.9375rem] text-ash">{p.type[lang]}</p>

        <p className="mt-6 max-w-[36ch] text-[1.0625rem] leading-[1.5]">{p.summary[lang]}</p>

        <ul className="mt-6 max-w-[36ch] text-[0.9375rem]">
          {p.facts[lang].map((f) => (
            <li key={f} className="border-t border-rule py-2.5 text-chalk/85 last:border-b">
              {f}
            </li>
          ))}
        </ul>

        {p.stack.length > 0 && (
          <p className="mt-5 max-w-[36ch] text-[0.875rem] text-ash">
            {t("builtWith")} {p.stack.join(", ")}
          </p>
        )}

        <p className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[0.9375rem]">
          <ExternalLink href={p.tiktok}>{t("watch")}</ExternalLink>
          {p.github && <ExternalLink href={p.github}>{t("code")}</ExternalLink>}
        </p>
      </div>
    </article>
  );
}

function Contact({ t }: { t: T }) {
  return (
    <section aria-labelledby="contact-title">
      <h2 id="contact-title" className="text-[0.9375rem] text-ash">
        {t("contact")}
      </h2>
      <p className="mt-3 max-w-[30ch] text-[1.0625rem]">{t("contactLine")}</p>
      <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-3 text-[0.9375rem]">
        <li>
          <ExternalLink href={PROFILE.tiktok.url}>TikTok</ExternalLink>
        </li>
        <li>
          <ExternalLink href={PROFILE.github.url}>GitHub</ExternalLink>
        </li>
        {PROFILE.email && (
          <li>
            <a className="link" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
          </li>
        )}
      </ul>
      <p className="mt-10 text-[0.8125rem] text-ash">© 2026 {PROFILE.name}</p>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="link inline-flex items-baseline gap-1.5" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true" className="text-[0.8em]">
        ↗
      </span>
    </a>
  );
}

function LangToggle({ lang, onChange, label }: { lang: Lang; onChange: (l: Lang) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 text-[0.8125rem]">
      {(["en", "fr"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onChange(l)}
          aria-pressed={lang === l}
          className={`rounded px-2 py-1 uppercase tracking-[0.04em] transition-colors ${
            lang === l ? "text-chalk" : "text-ash hover:text-chalk"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
