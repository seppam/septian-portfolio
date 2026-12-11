"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  ChevronDown,
  Code2,
  Cpu,
  Dumbbell,
  FileText,
  FlaskConical,
  Gamepad2,
  GitFork,
  Globe,
  Headset,
  HeartPulse,
  Monitor,
  Play,
  Scale,
  Scissors,
  Server,
  ShieldCheck,
  Sparkles,
  Sprout,
  Store,
  Terminal,
  TrendingUp,
  Wallet,
  Warehouse,
  Wrench,
  X,
} from "lucide-react";
import type { Project, ProjectPlatform } from "@/data/projects";
import { langHref, ui, type Lang } from "@/data/i18n";
import { Shot } from "./Media";

type CategoryKey = "all" | "featured" | "ai" | "systems" | "hackathons" | "tools" | "experiments";

export type ProjectsDirectoryProps = {
  lang: Lang;
  projects: Project[];
  liveMap: Record<string, "live" | "offline" | "none">;
  browserDemoMap: Record<string, boolean>;
  t3DemoMap: Record<string, "ok" | "offline" | "none">;
};

const PLATFORM_ORDER: ProjectPlatform[] = ["web", "ai", "cli", "desktop", "github"];

function ProjectGlyph({ name }: { name?: string }) {
  const props = { size: 26, strokeWidth: 1.9, "aria-hidden": true as const };
  switch (name) {
    case "activity":
      return <Activity {...props} />;
    case "git-fork":
      return <GitFork {...props} />;
    case "building":
      return <Building2 {...props} />;
    case "gamepad":
      return <Gamepad2 {...props} />;
    case "trending-up":
      return <TrendingUp {...props} />;
    case "shield-check":
      return <ShieldCheck {...props} />;
    case "file-text":
      return <FileText {...props} />;
    case "flask":
      return <FlaskConical {...props} />;
    case "monitor":
      return <Monitor {...props} />;
    case "headset":
      return <Headset {...props} />;
    case "briefcase":
      return <Briefcase {...props} />;
    case "sprout":
      return <Sprout {...props} />;
    case "dumbbell":
      return <Dumbbell {...props} />;
    case "warehouse":
      return <Warehouse {...props} />;
    case "server":
      return <Server {...props} />;
    case "scissors":
      return <Scissors {...props} />;
    case "heart-pulse":
      return <HeartPulse {...props} />;
    case "scale":
      return <Scale {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "wallet":
      return <Wallet {...props} />;
    case "wrench":
      return <Wrench {...props} />;
    case "store":
      return <Store {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "terminal":
      return <Terminal {...props} />;
    default:
      return <Code2 {...props} />;
  }
}

function PlatformIcon({ platform, size = 16 }: { platform: ProjectPlatform; size?: number }) {
  const props = { size, strokeWidth: 1.9, "aria-hidden": true as const };
  switch (platform) {
    case "web":
      return <Globe {...props} />;
    case "ai":
      return <Cpu {...props} />;
    case "cli":
      return <Terminal {...props} />;
    case "desktop":
      return <Monitor {...props} />;
    case "github":
      return <Code2 {...props} />;
  }
}

export default function ProjectsDirectory({
  lang,
  projects,
  liveMap,
  browserDemoMap,
  t3DemoMap,
}: ProjectsDirectoryProps) {
  const [category, setCategory] = useState<CategoryKey>("all");
  const [platform, setPlatform] = useState<ProjectPlatform | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [platOpen, setPlatOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);

  const catWrapRef = useRef<HTMLDivElement>(null);
  const platWrapRef = useRef<HTMLDivElement>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (catWrapRef.current && !catWrapRef.current.contains(e.target as Node)) setCatOpen(false);
      if (platWrapRef.current && !platWrapRef.current.contains(e.target as Node)) setPlatOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCatOpen(false);
        setPlatOpen(false);
        setSelected(null);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (selected) {
      closeModalBtnRef.current?.focus();
    }
  }, [selected]);

  const f = ui.filters;
  const nt = ui.newTab[lang];

  const byOrder = (a: Project, b: Project) => a.tier - b.tier || a.order - b.order;

  const matchesPlatform = (p: Project) => !platform || (p.platforms?.includes(platform) ?? false);

  const inCategory = (p: Project, cat: CategoryKey): boolean => {
    switch (cat) {
      case "all":
        return true;
      case "featured":
        return p.tier === 1;
      case "ai":
        return p.tier !== 3 && p.category === "ai";
      case "systems":
        return p.tier !== 3 && p.category === "systems";
      case "hackathons":
        return !!p.isHackathon;
      case "tools":
        return p.tier !== 3 && p.category === "tools";
      case "experiments":
        return p.tier === 3;
    }
  };

  const categoryDefs: { key: CategoryKey; label: string; count: number }[] = (
    ["all", "featured", "ai", "systems", "hackathons", "tools", "experiments"] as CategoryKey[]
  ).map((key) => ({
    key,
    label: f[key][lang],
    count: projects.filter((p) => inCategory(p, key)).length,
  }));

  const isFiltered = category !== "all" || platform !== null;

  // In default "all" view, partition projects cleanly without duplicates:
  // Featured (Tier 1), AI & Agents (Tier 2 AI), Systems & Backend (Tier 2 Systems),
  // Tools & Apps (Tier 2 Tools), Experiments (Tier 3).
  const defaultGroups: { key: CategoryKey; label: string; items: Project[]; initialVisible: boolean }[] = [
    {
      key: "featured",
      label: f.featured[lang],
      items: projects.filter((p) => p.tier === 1).sort(byOrder),
      initialVisible: true,
    },
    {
      key: "ai",
      label: f.ai[lang],
      items: projects.filter((p) => p.tier === 2 && p.category === "ai").sort(byOrder),
      initialVisible: true,
    },
    {
      key: "systems",
      label: f.systems[lang],
      items: projects.filter((p) => p.tier === 2 && p.category === "systems").sort(byOrder),
      initialVisible: false,
    },
    {
      key: "tools",
      label: f.tools[lang],
      items: projects.filter((p) => p.tier === 2 && p.category === "tools").sort(byOrder),
      initialVisible: false,
    },
    {
      key: "experiments",
      label: f.experiments[lang],
      items: projects.filter((p) => p.tier === 3).sort(byOrder),
      initialVisible: false,
    },
  ];

  const hiddenCount = defaultGroups
    .filter((g) => !g.initialVisible)
    .reduce((acc, g) => acc + g.items.length, 0);

  const filteredItems = projects
    .filter((p) => inCategory(p, category) && matchesPlatform(p))
    .sort(byOrder);

  const primaryAction = (p: Project): { href: string; external: boolean } | null => {
    if (p.caseStudy) return { href: langHref(lang, `/work/${p.slug}`), external: false };
    if (browserDemoMap[p.slug] && p.links.demo) return { href: p.links.demo, external: true };
    if (liveMap[p.slug] === "live" && p.links.live) return { href: p.links.live, external: true };
    if (t3DemoMap[p.slug] === "ok" && p.links.live) return { href: p.links.live, external: true };
    if (p.links.repos?.[0]) return { href: p.links.repos[0].url, external: true };
    return null;
  };

  const inlineStatus = (p: Project): string | null => {
    if (liveMap[p.slug] === "live") return ui.badge.live[lang].toLowerCase();
    if (browserDemoMap[p.slug]) return ui.badge.browserDemo[lang].toLowerCase();
    if (p.isHackathon) return "hackathon";
    if (p.badges.includes("prototype")) return ui.badge.prototype[lang].toLowerCase();
    if (t3DemoMap[p.slug] === "offline" || liveMap[p.slug] === "offline") return ui.badge.offline[lang].toLowerCase();
    return null;
  };

  const renderCard = (p: Project) => {
    const action = primaryAction(p);
    const status = inlineStatus(p);
    const isFeatured = p.tier === 1;
    const isDemo = browserDemoMap[p.slug];
    const isLive = liveMap[p.slug] === "live";
    const t3Ok = t3DemoMap[p.slug] === "ok";
    const liveOrDemoUrl = isDemo ? p.links.demo : (isLive || t3Ok ? p.links.live : undefined);
    const primaryRepo = p.links.repos?.[0];
    const firstVideo = !p.caseStudy ? p.links.videos?.[0] : undefined;

    return (
      <article
        key={p.slug}
        className="app-card"
        style={{ "--item-color": p.accentColor ?? "#0f6b4f" } as CSSProperties}
      >
        <div
          className={`app-squircle ${isFeatured ? "app-squircle-featured" : ""}`}
          aria-hidden="true"
        >
          <ProjectGlyph name={p.icon} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1.5 min-w-0">
            <h3 className="truncate text-[16px] font-semibold leading-snug text-[var(--text)]">
              {p.title}
            </h3>
            {status && (
              <span className="shrink-0 text-[12px] font-medium text-[var(--muted)]">
                · {status}
              </span>
            )}
          </div>

          <p className="mt-1 text-[13.5px] leading-[1.5] text-[var(--muted)]">
            {p.oneLiner[lang]}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelected(p)}
              className="app-chip app-chip-link"
            >
              {f.details[lang]}
            </button>
            {p.caseStudy && (
              <Link
                href={langHref(lang, `/work/${p.slug}`)}
                scroll={true}
                className="app-chip app-chip-link"
              >
                {ui.buttons.caseStudy[lang]}
              </Link>
            )}
            {liveOrDemoUrl && (
              <a
                href={liveOrDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="app-chip app-chip-link"
                aria-label={`${p.title} ${isDemo ? ui.buttons.tryDemo[lang] : ui.buttons.openDemo[lang]} (${nt})`}
              >
                <Globe size={11} aria-hidden />
                {isLive ? "Live" : "Demo"}
              </a>
            )}
            {primaryRepo && (
              <a
                href={primaryRepo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="app-chip app-chip-link"
                aria-label={`${p.title} GitHub (${nt})`}
              >
                <Code2 size={11} aria-hidden />
                GitHub
              </a>
            )}
            {firstVideo && (
              <a
                href={firstVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="app-chip app-chip-link"
                aria-label={`${p.title} ${firstVideo.label[lang]} (${nt})`}
              >
                <Play size={10} aria-hidden />
                {f.video[lang]}
              </a>
            )}
            {p.highlight && (
              <span className="app-chip hidden sm:inline-flex">{p.highlight[lang]}</span>
            )}
          </div>
        </div>

        {action &&
          (action.external ? (
            <a
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              className="app-open-btn"
              aria-label={`${f.open[lang]} ${p.title} (${nt})`}
            >
              {f.open[lang]}
            </a>
          ) : (
            <Link
              href={action.href}
              scroll={true}
              className="app-open-btn"
              aria-label={`${f.open[lang]} ${p.title}`}
            >
              {f.open[lang]}
            </Link>
          ))}
      </article>
    );
  };

  const activeCategoryLabel =
    category === "all" ? ui.sections.projectsTitle[lang] : `${ui.sections.projectsTitle[lang]} · ${f[category][lang]}`;

  return (
    <div className="mt-6">
      {/* Sticky header on mobile/tablet, inline bar on desktop */}
      <div className="apps-header-bar flex items-center justify-between gap-3">
        {/* Category Dropdown */}
        <div ref={catWrapRef} className="relative">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={catOpen}
            onClick={() => {
              setCatOpen((v) => !v);
              setPlatOpen(false);
            }}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 py-1.5 text-[20px] font-semibold tracking-tight text-[var(--text)] hover:text-[var(--accent)] md:text-[24px]"
          >
            <span>{activeCategoryLabel}</span>
            <ChevronDown
              size={18}
              aria-hidden
              className={`transition-transform duration-150 ${catOpen ? "rotate-180" : ""}`}
            />
          </button>

          {catOpen && (
            <div
              role="menu"
              aria-label={f.label[lang]}
              className="apps-menu absolute left-0 top-full z-30 mt-1.5 min-w-[230px]"
            >
              {categoryDefs.map((c) => {
                const selected = category === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    onClick={() => {
                      setCategory(c.key);
                      setCatOpen(false);
                    }}
                    className={`apps-menu-item ${selected ? "apps-menu-item-active" : ""}`}
                  >
                    <span>{c.label}</span>
                    <span className="mono text-[11px] opacity-75">{c.count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Platform Icon Buttons on sm+, Dropdown on < sm */}
        <div className="flex items-center gap-1.5">
          <div
            role="group"
            aria-label={f.platformsLabel[lang]}
            className="hidden items-center gap-1.5 sm:flex"
          >
            {PLATFORM_ORDER.map((pl) => {
              const active = platform === pl;
              return (
                <button
                  key={pl}
                  type="button"
                  aria-pressed={active}
                  aria-label={`${f.platforms[pl][lang]}`}
                  title={f.platforms[pl][lang]}
                  onClick={() => setPlatform((prev) => (prev === pl ? null : pl))}
                  className={`platform-btn ${active ? "platform-btn-active" : ""}`}
                >
                  <PlatformIcon platform={pl} size={16} />
                </button>
              );
            })}
          </div>

          {/* Mobile Platforms Dropdown */}
          <div ref={platWrapRef} className="relative sm:hidden">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={platOpen}
              onClick={() => {
                setPlatOpen((v) => !v);
                setCatOpen(false);
              }}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3 text-[14px] font-medium ${
                platform
                  ? "border-[var(--accent)] bg-[var(--live-bg)] text-[var(--live-fg)]"
                  : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)]"
              }`}
            >
              <span>{platform ? f.platforms[platform][lang] : f.platformsTrigger[lang]}</span>
              <ChevronDown
                size={15}
                aria-hidden
                className={`transition-transform duration-150 ${platOpen ? "rotate-180" : ""}`}
              />
            </button>

            {platOpen && (
              <div
                role="menu"
                aria-label={f.platformsLabel[lang]}
                className="apps-menu absolute right-0 top-full z-30 mt-1.5 min-w-[180px]"
              >
                {PLATFORM_ORDER.map((pl) => {
                  const selected = platform === pl;
                  return (
                    <button
                      key={pl}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        setPlatform((prev) => (prev === pl ? null : pl));
                        setPlatOpen(false);
                      }}
                      className={`apps-menu-item ${selected ? "apps-menu-item-active" : ""}`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <PlatformIcon platform={pl} size={15} />
                        {f.platforms[pl][lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Directory Content */}
      {isFiltered ? (
        <div className="mt-5">
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border hair bg-[var(--surface)] p-8 text-center">
              <p className="muted">{f.noMatches[lang]}</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setPlatform(null);
                }}
                className="btn btn-secondary btn-sm mt-4"
              >
                {f.clearFilter[lang]}
              </button>
            </div>
          ) : (
            <div className="apps-grid">{filteredItems.map(renderCard)}</div>
          )}
        </div>
      ) : (
        <div className="mt-4">
          {defaultGroups
            .filter((g) => g.initialVisible)
            .map((g) => (
              <section key={g.key} aria-label={g.label} className="mt-7 first:mt-2">
                <h3 className="mono muted mb-2 text-[12px] tracking-[0.08em]">{g.label}</h3>
                <div className="apps-grid">{g.items.map(renderCard)}</div>
              </section>
            ))}

          <div className={`apps-more ${expanded ? "" : "is-collapsed"}`}>
            {defaultGroups
              .filter((g) => !g.initialVisible)
              .map((g) => (
                <section key={g.key} aria-label={g.label} className="mt-8">
                  <h3 className="mono muted mb-2 text-[12px] tracking-[0.08em]">{g.label}</h3>
                  <div className="apps-grid">{g.items.map(renderCard)}</div>
                </section>
              ))}
          </div>

          {!expanded && hiddenCount > 0 && (
            <div className="relative z-10 -mt-3 flex justify-center">
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2 text-[14px] font-semibold text-[var(--text)] shadow-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>
                  {f.moreProjects[lang]} ({hiddenCount})
                </span>
                <ChevronDown size={16} aria-hidden />
              </button>
            </div>
          )}
        </div>
      )}

      {selected && (
        <div
          className="app-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="proj-modal-title"
            className="app-modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div
                className="flex items-start gap-3.5 min-w-0"
                style={{ "--item-color": selected.accentColor ?? "#0f6b4f" } as CSSProperties}
              >
                <div
                  className={`app-squircle ${selected.tier === 1 ? "app-squircle-featured" : ""}`}
                  aria-hidden="true"
                >
                  <ProjectGlyph name={selected.icon} />
                </div>
                <div className="min-w-0">
                  <p className="mono muted">{selected.meta[lang]}</p>
                  <h3 id="proj-modal-title" className="h3 mt-0.5 text-[var(--text)]">
                    {selected.title}
                  </h3>
                  {selected.highlight && (
                    <span className="metric-pill mt-1.5">{selected.highlight[lang]}</span>
                  )}
                </div>
              </div>
              <button
                ref={closeModalBtnRef}
                type="button"
                onClick={() => setSelected(null)}
                aria-label={f.close[lang]}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <X size={18} aria-hidden />
              </button>
            </div>

            <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--text)]">
              {selected.oneLiner[lang]}
            </p>

            {selected.images?.[0] && (
              <div className="frame mt-4 overflow-hidden">
                <Shot
                  img={selected.images[0]}
                  lang={lang}
                  sizes="(min-width: 640px) 580px, 92vw"
                />
              </div>
            )}

            {selected.bullets && (
              <ul className="small mt-4 flex list-disc flex-col gap-2 pl-5 text-[var(--muted)]">
                {selected.bullets[lang].map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}

            {selected.stack.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={ui.sections.stack[lang]}>
                {selected.stack.map((s) => (
                  <li key={s} className="chip">{s}</li>
                ))}
              </ul>
            )}

            {selected.links.repoNote && (
              <p className="small muted mt-3">{selected.links.repoNote[lang]}</p>
            )}

            <div className="mt-6 flex flex-wrap gap-2.5 border-t hair pt-4">
              {liveMap[selected.slug] === "live" && selected.links.live && (
                <a
                  href={selected.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  {ui.buttons.live[lang]} <ArrowUpRight size={16} aria-hidden />
                </a>
              )}
              {browserDemoMap[selected.slug] && selected.links.demo && (
                <a
                  href={selected.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  {ui.buttons.tryDemo[lang]} <ArrowUpRight size={16} aria-hidden />
                </a>
              )}
              {t3DemoMap[selected.slug] === "ok" && selected.links.live && (
                <a
                  href={selected.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  {ui.buttons.openDemo[lang]} <ArrowUpRight size={16} aria-hidden />
                </a>
              )}
              {selected.caseStudy && (
                <Link
                  href={langHref(lang, `/work/${selected.slug}`)}
                  scroll={true}
                  onClick={() => setSelected(null)}
                  className="btn btn-primary btn-sm"
                >
                  {ui.buttons.caseStudy[lang]} <ArrowRight size={16} aria-hidden />
                </Link>
              )}
              {selected.links.repos?.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  {r.label[lang]} <ArrowUpRight size={16} aria-hidden />
                </a>
              ))}
              {selected.links.readme && (
                <a
                  href={selected.links.readme}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  {ui.buttons.readme[lang]} <ArrowUpRight size={16} aria-hidden />
                </a>
              )}
              {selected.links.videos?.map((v) => (
                <a
                  key={v.url}
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  {v.label[lang]} <ArrowUpRight size={16} aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
