"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectCategory } from "@/data/projects";
import { ui, type Lang } from "@/data/i18n";
import { Badge } from "./Badges";
import { Shot } from "./Media";

type FilterKey = "all" | ProjectCategory;

export type ProjectsFilterProps = {
  lang: Lang;
  t2: Project[];
  t3: Project[];
  browserDemoOk: Record<string, boolean>;
  t3DemoState: Record<string, "ok" | "offline" | "none">;
};

export default function ProjectsFilter({
  lang,
  t2,
  t3,
  browserDemoOk,
  t3DemoState,
}: ProjectsFilterProps) {
  const [active, setActive] = useState<FilterKey>("all");
  const s = ui.sections;
  const f = ui.filters;
  const nt = ui.newTab[lang];

  const counts: Record<FilterKey, number> = {
    all: t2.length,
    ai: t2.filter((p) => p.category === "ai").length,
    systems: t2.filter((p) => p.category === "systems").length,
    tools: t2.filter((p) => p.category === "tools").length,
  };

  const keys: FilterKey[] = ["all", "ai", "systems", "tools"];
  const visible = active === "all" ? t2 : t2.filter((p) => p.category === active);

  const categoryLabel = (cat?: ProjectCategory) => {
    if (!cat) return null;
    return f[cat][lang];
  };

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label={f.label[lang]} className="flex flex-wrap gap-2">
          {keys.map((k) => {
            const isActive = active === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(k)}
                className={`filter-pill ${isActive ? "filter-pill-active" : ""}`}
              >
                <span>{f[k][lang]}</span>
                <span className="mono opacity-80">{counts[k]}</span>
              </button>
            );
          })}
        </div>
        <p className="mono muted" aria-live="polite">
          {f.showing[lang]} {visible.length} / {t2.length}
        </p>
      </div>

      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {visible.map((p) => {
          const isDemo = !!browserDemoOk[p.slug];
          const catText = categoryLabel(p.category);
          return (
            <li key={p.slug} className="card flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="mono muted">{catText ?? p.meta[lang]}</span>
                <div className="flex flex-wrap items-center gap-2">
                  {p.highlight && <span className="metric-pill">{p.highlight[lang]}</span>}
                  {isDemo && <Badge>{ui.badge.browserDemo[lang]}</Badge>}
                </div>
              </div>

              {p.images?.[0] && (
                <div className="frame overflow-hidden">
                  <div className="aspect-[16/9] overflow-hidden rounded-[6px] bg-[var(--bg)]">
                    <Shot
                      img={p.images[0]}
                      lang={lang}
                      sizes="(min-width: 960px) 520px, 92vw"
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <h3 className="h3">{p.title}</h3>
                <p className="small muted">{p.oneLiner[lang]}</p>
                {p.links.repoNote && <p className="small muted">{p.links.repoNote[lang]}</p>}
              </div>

              <ul className="flex flex-wrap gap-2" aria-label={s.stack[lang]}>
                {p.stack.map((x) => (
                  <li key={x} className="chip">{x}</li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {isDemo && p.links.demo && (
                  <a
                    className="btn btn-primary btn-sm"
                    href={p.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} ${ui.buttons.tryDemo[lang].toLowerCase()} (${nt})`}
                  >
                    {ui.buttons.tryDemo[lang]} <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
                {p.links.repos?.map((r) => (
                  <a
                    key={r.url}
                    className="btn btn-secondary btn-sm"
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} ${r.label[lang].toLowerCase()} GitHub (${nt})`}
                  >
                    {r.label[lang]} <ArrowUpRight size={16} aria-hidden />
                  </a>
                ))}
                {p.links.readme && (
                  <a
                    className="btn btn-secondary btn-sm"
                    href={p.links.readme}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`README ${p.title} (${nt})`}
                  >
                    {ui.buttons.readme[lang]} <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <details className="mt-8 rounded-2xl border hair bg-[var(--surface)] p-4 md:p-6">
        <summary className="h3 flex min-h-11 cursor-pointer items-center">
          {s.earlier[lang]} ({t3.length})
        </summary>
        <ul className="mt-4 divide-y divide-[var(--border)]">
          {t3.map((p) => {
            const demo = t3DemoState[p.slug] ?? "none";
            return (
              <li
                key={p.slug}
                className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between md:gap-6"
              >
                {p.images?.[0] && (
                  <div
                    className={`frame w-full max-w-[160px] shrink-0 md:order-first ${
                      p.images[0].kind === "mobile"
                        ? "frame-phone max-w-[72px] md:max-w-[72px]"
                        : "md:max-w-[144px]"
                    }`}
                  >
                    <Shot img={p.images[0]} lang={lang} sizes="144px" />
                  </div>
                )}
                <div className="md:mr-auto">
                  <p className="font-semibold">
                    {p.title} <span className="mono muted ml-1 block md:inline">{p.meta[lang]}</span>
                  </p>
                  <p className="small muted">{p.oneLiner[lang]}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {demo === "offline" && <Badge kind="warn">{ui.badge.offline[lang]}</Badge>}
                  {p.badges.includes("prototype") && (
                    <Badge kind="warn">{ui.badge.prototype[lang]}</Badge>
                  )}
                  {demo === "ok" && (
                    <a
                      className="btn btn-secondary btn-sm"
                      href={p.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} ${ui.buttons.openDemo[lang].toLowerCase()} (${nt})`}
                    >
                      {ui.buttons.openDemo[lang]} <ArrowUpRight size={16} aria-hidden />
                    </a>
                  )}
                  {p.links.repos?.map((r) => (
                    <a
                      key={r.url}
                      className="btn btn-secondary btn-sm"
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} ${r.label[lang].toLowerCase()} GitHub (${nt})`}
                    >
                      {r.label[lang]} <ArrowUpRight size={16} aria-hidden />
                    </a>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </details>
    </>
  );
}
