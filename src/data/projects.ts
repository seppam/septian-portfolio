// All project content lives here. Add a project = add one object.
// Cards, case-study pages, sitemap and the link checker all read this file.
// Text fields are { en, id }.
//
// Live badge rule: only tier 1 projects can show "Live", and only when links.live is
// set AND the build-time link checker (scripts/check-links.mjs) saw HTTP 200 for it.
// Only URSSET and GameForge AI are shown as live. Tier 3 links are plain "Open demo".

import type { Loc } from "./i18n";

export type Badge = "solo" | "team" | "participant" | "prototype" | "notlive" | "pm" | "browserDemo";
export type ProjectCategory = "ai" | "systems" | "tools";
export type ProjectPlatform = "web" | "ai" | "cli" | "desktop" | "github";

export type ProjectImage = {
  src: string;
  alt: Loc<string>;
  kind: "desktop" | "mobile";
  width: number;
  height: number;
  caption?: Loc<string>;
};

export type Clip = {
  src: string; // mp4, silent, H.264
  poster: string; // webp
  width: number;
  height: number;
  label: Loc<string>; // accessible name of the play button and video
};

export type Project = {
  slug: string;
  tier: 1 | 2 | 3;
  order: number;
  featured?: boolean;
  category?: ProjectCategory;
  platforms?: ProjectPlatform[];
  isHackathon?: boolean;
  accentColor?: string;
  icon?: string;
  highlight?: Loc<string>;
  title: string;
  meta: Loc<string>;
  oneLiner: Loc<string>;
  bullets?: Loc<[string, string, string]>; // tier 1 only
  stack: string[];
  badges: Badge[];
  teamLabel?: Loc<string>;
  links: {
    live?: string;
    /** Browser demo (no server, fictional data). Shown as a "Try the demo" button and a "Browser demo" badge only when it returns 200 at build time. */
    demo?: string;
    repos?: { label: Loc<string>; url: string }[];
    repoNote?: Loc<string>;
    videos?: { label: Loc<string>; url: string }[];
    readme?: string;
  };
  /** Screenshots. Empty/absent: the card shows its drawn diagram (if any) or no visual. */
  images?: ProjectImage[];
  /** Optional short silent clip; loads only when the visitor presses play. Needs an image as the first desktop shot. */
  clip?: Clip;
  visual?: "pipeline" | "contracts" | "gateway" | "opspilot";
  caseStudy?: boolean;
};

const gh = (path: string) => `https://github.com/${path}`;
const REPO: Loc<string> = { en: "Repo", id: "Repo" };

export const projects: Project[] = [
  {
    slug: "opspilot",
    tier: 1,
    order: 1,
    featured: true,
    category: "ai",
    platforms: ["ai", "cli", "github"],
    accentColor: "#0f6b4f",
    icon: "activity",
    title: "OpsPilot",
    meta: { en: "Solo · Systems & AI · Nov 2026", id: "Solo · Sistem & AI · Nov 2026" },
    oneLiner: {
      en: "LLM incident-investigation agent (LangGraph + MCP) over a dockerised microservice stack with 15 injectable chaos cases, human approval, and a 210-run evaluation.",
      id: "Agen investigasi insiden LLM (LangGraph + MCP) di atas stack microservis Docker dengan 15 kasus chaos, persetujuan manusia, dan evaluasi 210 run.",
    },
    bullets: {
      en: [
        "Monitors a 6-service e-commerce stack (FastAPI, Redis, Postgres, Prometheus, Loki, Jaeger) and investigates Alertmanager webhooks via read-only MCP tools.",
        "Deterministic triage + budgeted LangGraph loop, human-in-the-loop approval UI, and an allowlisted action runner with audit trail.",
        "Evaluated across 210 scored runs (14 chaos cases × 5 variants): 75.0% accuracy at $0.00023 per correct diagnosis on a free model chain.",
      ],
      id: [
        "Memantau stack e-commerce 6 layanan (FastAPI, Redis, Postgres, Prometheus, Loki, Jaeger) dan menginvestigasi webhook Alertmanager lewat tool MCP read-only.",
        "Triase deterministik + loop LangGraph beranggaran token, UI persetujuan manusia, dan action runner ber-allowlist dengan jejak audit.",
        "Dievaluasi pada 210 run (14 kasus chaos × 5 varian): akurasi 75,0% dengan biaya $0,00023 per diagnosis benar di rantai model gratis.",
      ],
    },
    stack: ["Python", "LangGraph", "MCP", "FastAPI", "Prometheus / Grafana"],
    badges: ["solo", "notlive"],
    links: {
      repos: [{ label: REPO, url: gh("seppam/opspilot") }],
      readme: gh("seppam/opspilot#readme"),
      repoNote: {
        en: "Runs locally via Docker Compose (needs 6 CPUs / 4 GiB RAM for the full observability + chaos stack).",
        id: "Dijalankan lokal lewat Docker Compose (membutuhkan 6 CPU / 4 GiB RAM untuk seluruh stack observabilitas + chaos).",
      },
    },
    images: [
      {
        src: "/work/opspilot/detail.webp",
        alt: {
          en: "OpsPilot incident detail page showing root cause diagnosis, cited evidence, executed remediation action, and audit trail",
          id: "Halaman detail insiden OpsPilot yang menampilkan diagnosis akar masalah, bukti, aksi remediasi, dan jejak audit",
        },
        kind: "desktop",
        width: 880,
        height: 856,
        caption: {
          en: "Incident detail view: diagnosis, cited evidence, human approval, and action audit trail.",
          id: "Tampilan detail insiden: diagnosis, bukti tercantum, persetujuan manusia, dan jejak audit aksi.",
        },
      },
      {
        src: "/work/opspilot/list.webp",
        alt: {
          en: "OpsPilot incident list showing active and resolved chaos incidents with status badges",
          id: "Daftar insiden OpsPilot yang menampilkan insiden chaos aktif dan selesai beserta lencana status",
        },
        kind: "desktop",
        width: 880,
        height: 550,
        caption: {
          en: "Incident list view with triage status and LLM token usage.",
          id: "Daftar insiden dengan status triase dan pemakaian token LLM.",
        },
      },
      {
        src: "/work/opspilot/grafana.webp",
        alt: {
          en: "Grafana overview dashboard for the Warung Cepat microservice stack showing request rate, latency, and error metrics",
          id: "Dasbor ringkasan Grafana untuk stack microservis Warung Cepat yang menampilkan laju permintaan, latensi, dan error",
        },
        kind: "desktop",
        width: 880,
        height: 591,
        caption: {
          en: "Grafana dashboard for the Warung Cepat stack with deploy annotations.",
          id: "Dasbor Grafana untuk stack Warung Cepat dengan anotasi deploy.",
        },
      },
    ],
    visual: "opspilot",
    caseStudy: true,
  },
  {
    slug: "simpang",
    tier: 1,
    order: 2,
    featured: true,
    category: "ai",
    platforms: ["ai", "web", "github"],
    accentColor: "#0d9488",
    icon: "git-fork",
    title: "Simpang",
    meta: { en: "Solo · AI Infrastructure · Oct–Nov 2026", id: "Solo · Infrastruktur AI · Okt–Nov 2026" },
    oneLiner: {
      en: "Governed OpenAI-compatible inference gateway routing across 6 cloud and self-hosted LLM providers with per-tenant quotas, pgvector RAG drivers, shadow traffic, and CI-gated evaluations.",
      id: "Gateway inferensi kompatibel OpenAI dengan tata kelola: routing ke 6 provider LLM cloud dan self-hosted, kuota per tenant, driver RAG pgvector, traffic shadow, dan evaluasi ber-gerbang CI.",
    },
    bullets: {
      en: [
        "Fastify + TypeScript `/v1/chat/completions` gateway supporting Groq, Gemini, OpenRouter, Hugging Face, Anthropic, and Ollama/vLLM with circuit breakers.",
        "Per-tenant SHA-256 API keys, monthly token caps, OAuth2/RBAC Vue 3 operator console, and Helm chart for Kubernetes.",
        "CI-gated evals: ticket-triage task success rose from 10% to 33% at 3× lower cost; portfolio-qa hit 94.4% task success (100% excl. rate limits).",
      ],
      id: [
        "Gateway `/v1/chat/completions` Fastify + TypeScript yang mendukung Groq, Gemini, OpenRouter, Hugging Face, Anthropic, dan Ollama/vLLM dengan circuit breaker.",
        "Kunci API tenant SHA-256, batas token bulanan, konsol operator Vue 3 dengan OAuth2/RBAC, serta Helm chart untuk Kubernetes.",
        "Evaluasi ber-gerbang CI: keberhasilan ticket-triage naik dari 10% ke 33% dengan biaya 3× lebih hemat; portfolio-qa mencapai 94,4% (100% di luar rate limit).",
      ],
    },
    stack: ["TypeScript", "Fastify", "Postgres / pgvector", "Vue 3", "Kubernetes / Helm"],
    badges: ["solo", "notlive"],
    links: {
      repos: [{ label: REPO, url: gh("seppam/simpang") }],
      readme: gh("seppam/simpang#readme"),
      repoNote: {
        en: "Runs locally via Docker Compose + Postgres/pgvector or kind Kubernetes.",
        id: "Dijalankan lokal lewat Docker Compose + Postgres/pgvector atau kind Kubernetes.",
      },
    },
    visual: "gateway",
    caseStudy: true,
  },
  {
    slug: "ursset",
    tier: 1,
    order: 3,
    featured: true,
    category: "systems",
    platforms: ["web", "github"],
    isHackathon: true,
    accentColor: "#2563eb",
    icon: "building",
    title: "URSSET",
    meta: { en: "Hackathon · Solo · Oct 2026", id: "Hackathon · Solo · Okt 2026" },
    oneLiner: {
      en: "Buy a share of a rental property, receive rent, and resell, with ownership and payouts verifiable onchain. Runs on Robinhood Chain Testnet (testnet, not real money).",
      id: "Beli bagian dari properti sewa, terima hasil sewanya, dan jual kembali, dengan kepemilikan dan pembayaran yang bisa diverifikasi onchain. Berjalan di Robinhood Chain Testnet (testnet, bukan uang sungguhan).",
    },
    bullets: {
      en: [
        "Solo build for Ethereum Jakarta Hackathon 2026 (participant): Next.js app with Privy embedded wallets, so users never handle a seed phrase.",
        "7 Solidity contract types covered by 45 Foundry tests; KYC allow-list enforced inside the token contract.",
        "Pro-rata rent splits and non-custodial resale; bilingual ID/EN interface.",
      ],
      id: [
        "Dibangun sendirian untuk Ethereum Jakarta Hackathon 2026 (peserta): aplikasi Next.js dengan wallet tertanam Privy, sehingga pengguna tidak perlu mengurus seed phrase.",
        "7 jenis kontrak Solidity dengan 45 tes Foundry; allow-list KYC ditegakkan di dalam kontrak token.",
        "Pembagian sewa pro rata dan jual kembali non-custodial; antarmuka dwibahasa ID/EN.",
      ],
    },
    stack: ["Next.js", "Privy", "Solidity", "Foundry", "Robinhood Chain Testnet"],
    badges: ["solo", "participant"],
    links: {
      live: "https://ursset.vercel.app",
      repos: [{ label: REPO, url: gh("seppam/ursset") }],
      videos: [
        { label: { en: "Pitch video", id: "Video pitch" }, url: "https://youtu.be/jGRaYYAL9Hg" },
        { label: { en: "Demo video", id: "Video demo" }, url: "https://youtu.be/lO4ZWxfpNtI" },
      ],
    },
    images: [
      {
        src: "/work/ursset/desktop-property-id.webp",
        alt: {
          en: "URSSET property page in Indonesian: Kos Dago Asri Bandung with unit price, occupancy and sign-in panel",
          id: "Halaman properti URSSET dalam bahasa Indonesia: Kos Dago Asri Bandung dengan harga unit, okupansi, dan panel masuk",
        },
        kind: "desktop",
        width: 1440,
        height: 900,
        caption: {
          en: "Property page on desktop (Indonesian default). Testnet demo, illustrative data.",
          id: "Halaman properti di desktop (bawaan bahasa Indonesia). Demo testnet, data ilustrasi.",
        },
      },
      {
        src: "/work/ursset/mobile-home-id.webp",
        alt: {
          en: "URSSET home screen on a phone in Indonesian: the headline '3 langkah, kamu punya aset' and the three-step guide",
          id: "Layar beranda URSSET di ponsel dalam bahasa Indonesia: judul '3 langkah, kamu punya aset' dan panduan tiga langkah",
        },
        kind: "mobile",
        width: 780,
        height: 1688,
        caption: {
          en: "Home on mobile, Indonesian. The product is mobile-first.",
          id: "Beranda di mobile, bahasa Indonesia. Produknya mobile-first.",
        },
      },
      {
        src: "/work/ursset/mobile-home-en.webp",
        alt: {
          en: "URSSET home screen on a phone in English: '3 steps, you own an asset'",
          id: "Layar beranda URSSET di ponsel dalam bahasa Inggris: '3 steps, you own an asset'",
        },
        kind: "mobile",
        width: 780,
        height: 1688,
        caption: {
          en: "Same screen in English, from the ID | EN switch.",
          id: "Layar yang sama dalam bahasa Inggris, dari pengalih ID | EN.",
        },
      },
      {
        src: "/work/ursset/desktop-home-en.webp",
        alt: {
          en: "URSSET home page on desktop in English with the three-step How it works row",
          id: "Beranda URSSET di desktop dalam bahasa Inggris dengan baris tiga langkah How it works",
        },
        kind: "desktop",
        width: 1440,
        height: 650,
        caption: { en: "Home on desktop, English.", id: "Beranda di desktop, bahasa Inggris." },
      },
      {
        src: "/work/ursset/mobile-property-en.webp",
        alt: {
          en: "URSSET property page on a phone in English with units sold and the start button",
          id: "Halaman properti URSSET di ponsel dalam bahasa Inggris dengan unit terjual dan tombol mulai",
        },
        kind: "mobile",
        width: 780,
        height: 1688,
        caption: {
          en: "Property page on mobile, English: units sold, verified-onchain badge, price per unit.",
          id: "Halaman properti di mobile, bahasa Inggris: unit terjual, lencana terverifikasi onchain, harga per unit.",
        },
      },
    ],
    visual: "contracts",
    caseStudy: true,
  },
  {
    slug: "gameforge",
    tier: 1,
    order: 4,
    featured: true,
    category: "ai",
    platforms: ["web", "ai", "github"],
    accentColor: "#7c3aed",
    icon: "gamepad",
    title: "GameForge AI",
    meta: { en: "Team of 4 · Remote · Sep 2026", id: "Tim berempat · Remote · Sep 2026" },
    oneLiner: {
      en: "Describe a game in plain English; a multi-agent pipeline generates a playable one in the browser.",
      id: "Deskripsikan game dalam bahasa Inggris biasa; pipeline multi-agent menghasilkan game yang bisa dimainkan di browser.",
    },
    bullets: {
      en: [
        "Backend and multi-agent AI orchestration; 25 of 61 commits in a teammate's repository.",
        "Multi-provider LLM fallback so a failing model does not stop a generation; Kenney asset pipeline.",
        "MAXY Academy Project Sprint for KADA alumni, 7 to 18 Sep 2026.",
      ],
      id: [
        "Backend dan orkestrasi AI multi-agen; 25 dari 61 commit di repositori rekan tim.",
        "Fallback LLM multi-provider agar satu model yang gagal tidak menghentikan proses generate; pipeline aset Kenney.",
        "Sprint proyek MAXY Academy untuk alumni KADA, 7 sampai 18 Sep 2026.",
      ],
    },
    stack: ["Next.js", "Supabase", "Phaser", "Playwright", "Claude / OpenAI / Gemini / Groq"],
    badges: ["team"],
    teamLabel: { en: "Team of 4", id: "Tim berempat" },
    links: {
      live: "https://game-forge-rho.vercel.app",
      repos: [{ label: { en: "Repo (teammate's repository)", id: "Repo (repositori rekan tim)" }, url: gh("devinfebrian/GameForge") }],
      repoNote: {
        en: "Code lives in a teammate's repository. The product is still being improved.",
        id: "Kodenya ada di repositori rekan tim. Produknya masih terus disempurnakan.",
      },
    },
    // Frames cropped from the owner's screen recordings of the team app running locally (browser chrome,
    // desktop and every sensitive screen excluded). Derived assets only; originals are never in the repo.
    images: [
      {
        src: "/work/gameforge/game-breaker.webp",
        alt: {
          en: "GameForge Studio showing a generated brick-breaker game running in the preview, with the agent chat on the left",
          id: "GameForge Studio menampilkan game brick-breaker hasil generate yang berjalan di pratinjau, dengan chat agen di sebelah kiri",
        },
        kind: "desktop",
        width: 1440,
        height: 738,
        caption: {
          en: "A generated brick-breaker running in the Studio preview. Captured from a local build of the team app.",
          id: "Game brick-breaker hasil generate yang berjalan di pratinjau Studio. Diambil dari build lokal aplikasi tim.",
        },
      },
      {
        src: "/work/gameforge/studio-start.webp",
        alt: {
          en: "GameForge Studio start screen with four starter ideas and a prompt box",
          id: "Layar awal GameForge Studio dengan empat ide awal dan kotak prompt",
        },
        kind: "desktop",
        width: 1440,
        height: 738,
        caption: { en: "Studio start screen: describe a game or pick a starter idea.", id: "Layar awal Studio: deskripsikan game atau pilih ide awal." },
      },
      {
        src: "/work/gameforge/agent-plan.webp",
        alt: {
          en: "Generation plan in progress: spec step done, asset mapping and coder steps running, with the synthesized game architecture shown",
          id: "Rencana generate yang sedang berjalan: langkah spec selesai, pemetaan aset dan langkah coder berjalan, dengan arsitektur game hasil sintesis",
        },
        kind: "desktop",
        width: 1440,
        height: 738,
        caption: { en: "The agent pipeline at work: spec, assets, coder.", id: "Pipeline agen saat bekerja: spec, aset, coder." },
      },
      {
        src: "/work/gameforge/game-runner.webp",
        alt: {
          en: "A generated endless-runner game in the preview with score, lives and distance, next to the agent chat",
          id: "Game endless-runner hasil generate di pratinjau dengan skor, nyawa, dan jarak, di samping chat agen",
        },
        kind: "desktop",
        width: 1440,
        height: 738,
        caption: { en: "A second generated game: an endless runner.", id: "Game kedua hasil generate: endless runner." },
      },
      {
        src: "/work/gameforge/landing.webp",
        alt: {
          en: "GameForge landing page: 'Turn any idea into a playable game in seconds' with a three-step how-it-works section",
          id: "Halaman depan GameForge: 'Turn any idea into a playable game in seconds' dengan bagian tiga langkah cara kerja",
        },
        kind: "desktop",
        width: 1440,
        height: 738,
        caption: { en: "Landing page of the product.", id: "Halaman depan produk." },
      },
    ],
    clip: {
      src: "/work/gameforge/demo.mp4",
      poster: "/work/gameforge/demo-poster.webp",
      width: 1280,
      height: 656,
      label: {
        en: "Silent 9-second clip of a generated brick-breaker game being played",
        id: "Klip 9 detik tanpa suara dari game brick-breaker hasil generate yang dimainkan",
      },
    },
    visual: "pipeline",
    caseStudy: true,
  },
  {
    slug: "sectors-ai-advisor",
    tier: 1,
    order: 5,
    featured: false,
    category: "ai",
    platforms: ["web", "ai", "github"],
    isHackathon: true,
    accentColor: "#0284c7",
    icon: "trending-up",
    title: "Sectors AI Advisor",
    meta: { en: "Hackathon · Solo · Oct 2026", id: "Hackathon · Solo · Okt 2026" },
    oneLiner: {
      en: "An assistant that explains Indonesian stock market data in plain Indonesian, with a source on every answer.",
      id: "Asisten yang menjelaskan data pasar saham Indonesia dalam bahasa Indonesia yang sederhana, dengan sumber di setiap jawaban.",
    },
    bullets: {
      en: [
        "Sectors Hackathon 2026, Track 1 (participant). A solo project, submitted under the team name cobacobaberhadiah.",
        "Guardrail refuses trade and price-prediction requests before any API or LLM call.",
        "Swappable LLM provider; 10 scenarios tested on live data.",
      ],
      id: [
        "Sectors Hackathon 2026, Track 1 (peserta). Proyek solo, didaftarkan dengan nama tim cobacobaberhadiah.",
        "Guardrail menolak permintaan transaksi dan prediksi harga sebelum memanggil API atau LLM mana pun.",
        "Provider LLM bisa diganti; 10 skenario diuji dengan data live.",
      ],
    },
    stack: ["Next.js", "Sectors API v2", "LLM provider swap"],
    badges: ["solo", "participant", "notlive"],
    links: {
      repos: [{ label: REPO, url: gh("seppam/sectors-ai-advisor") }],
      videos: [
        { label: { en: "Teaser (1 min)", id: "Teaser (1 mnt)" }, url: "https://youtu.be/K4uEjemUpfo" },
        { label: { en: "Demo and walkthrough (3 min)", id: "Demo dan penjelasan teknis (3 mnt)" }, url: "https://youtu.be/bpj0dAYByU0" },
      ],
      repoNote: {
        en: "Demo not hosted: running it needs a Sectors API key with quota. Watch the videos or run it locally from the repo.",
        id: "Demo tidak di-host: untuk menjalankannya dibutuhkan API key Sectors dengan kuota. Tonton videonya atau jalankan secara lokal dari repo.",
      },
    },
    images: [
      {
        src: "/work/sectors/answer.webp",
        alt: {
          en: "Sectors AI Advisor on a phone: an Indonesian answer about BBCA with glossary terms, a source link and a not-investment-advice note",
          id: "Sectors AI Advisor di ponsel: jawaban dalam bahasa Indonesia tentang BBCA dengan istilah glosarium, tautan sumber, dan catatan bukan rekomendasi investasi",
        },
        kind: "mobile",
        width: 440,
        height: 952,
      },
    ],
  },
  {
    slug: "verihire",
    tier: 1,
    order: 6,
    featured: false,
    category: "ai",
    platforms: ["web", "ai", "github"],
    accentColor: "#4f46e5",
    icon: "shield-check",
    title: "VeriHire",
    meta: { en: "KADA Phase 3 · Team of 5 · Feb to Apr 2026", id: "KADA Phase 3 · Tim berlima · Feb sampai Apr 2026" },
    oneLiner: {
      en: "A platform that analyses a CV and flags likely job scams.",
      id: "Platform yang menganalisis CV dan menandai lowongan yang kemungkinan penipuan.",
    },
    bullets: {
      en: [
        "PM and Lead Developer of a team of 5 in the 250-hour KADA Phase 3 (Batch 3).",
        "Built the Node.js and Express backend on MongoDB: JWT auth, CV parsing and ATS analysis, Gemini and Elice AI integration (13 commits).",
        "Contributed to the React frontend (6 of 20 commits in a teammate's repository).",
      ],
      id: [
        "PM dan Lead Developer dalam tim berlima di KADA Phase 3 (Batch 3), program 250 jam.",
        "Membangun backend Node.js dan Express di atas MongoDB: autentikasi JWT, parsing CV dan analisis ATS, integrasi AI Gemini dan Elice (13 commit).",
        "Berkontribusi pada frontend React (6 dari 20 commit di repositori rekan tim).",
      ],
    },
    stack: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
    badges: ["team", "pm"],
    teamLabel: { en: "Team of 5", id: "Tim berlima" },
    links: {
      repos: [
        { label: { en: "Backend", id: "Backend" }, url: gh("seppam/verihire-backend") },
        { label: { en: "Frontend", id: "Frontend" }, url: gh("timurboys112/verihire-capstone") },
      ],
    },
    caseStudy: true,
  },

  // Tier 2: first sentence of each repo README, claims limited to what it says.
  {
    slug: "po-agent",
    tier: 2,
    order: 1,
    category: "ai",
    platforms: ["web", "ai", "github"],
    accentColor: "#d97706",
    icon: "file-text",
    highlight: { en: "92.5% SKU · 0 unflagged errors", id: "92,5% SKU · 0 error tanpa peringatan" },
    title: "PO Agent",
    meta: { en: "Forward-deployed AI", id: "AI forward-deployed" },
    oneLiner: {
      en: "Converts shop purchase orders (PDFs, handwritten photos, Excel) into draft Odoo ERP sales orders with human-in-the-loop review and prompt-injection checks.",
      id: "Mengubah purchase order toko (PDF, foto tulisan tangan, Excel) menjadi draf sales order Odoo ERP dengan peninjauan manusia dan deteksi prompt injection.",
    },
    stack: ["Python", "FastAPI", "HTMX", "Odoo 19", "Playwright"],
    badges: ["solo"],
    links: {
      repos: [{ label: REPO, url: gh("seppam/fde-portfolio") }],
      readme: gh("seppam/fde-portfolio#readme"),
    },
    images: [
      {
        src: "/work/po-agent/review.webp",
        alt: {
          en: "PO Agent review screen showing an ambiguous line item flagged for admin confirmation before creating an Odoo draft quotation",
          id: "Layar tinjauan PO Agent yang menandai item ambigu untuk dikonfirmasi admin sebelum membuat draf penawaran di Odoo",
        },
        kind: "desktop",
        width: 720,
        height: 450,
      },
    ],
  },
  {
    slug: "struk-kilat",
    tier: 2,
    order: 2,
    category: "systems",
    platforms: ["web", "cli", "github"],
    accentColor: "#059669",
    icon: "flask",
    highlight: { en: "78 tests · 87% coverage", id: "78 tes · 87% cakupan" },
    title: "Struk Kilat",
    meta: { en: "SDET & test pyramid", id: "SDET & piramida tes" },
    oneLiner: {
      en: "FastAPI + S3/SQS expense-report app tested across 5 layers: unit, API, integration against 3 AWS emulators (moto, Floci, and a custom stdlib mini_aws), and Playwright E2E.",
      id: "Aplikasi laporan pengeluaran FastAPI + S3/SQS yang diuji dalam 5 lapisan: unit, API, integrasi terhadap 3 emulator AWS (moto, Floci, dan mini_aws buatan sendiri), serta Playwright E2E.",
    },
    stack: ["Python", "FastAPI", "pytest", "Playwright", "AWS S3/SQS"],
    badges: ["solo"],
    links: {
      repos: [{ label: REPO, url: gh("seppam/sdet-portfolio") }],
      readme: gh("seppam/sdet-portfolio#readme"),
    },
    images: [
      {
        src: "/work/struk-kilat/result.webp",
        alt: {
          en: "Struk Kilat job result showing category totals and four rejected CSV rows with per-row validation reasons",
          id: "Hasil pemrosesan Struk Kilat yang menampilkan total per kategori dan empat baris CSV yang ditolak beserta alasannya",
        },
        kind: "desktop",
        width: 720,
        height: 690,
      },
    ],
  },
  {
    slug: "tabdisplay",
    tier: 2,
    order: 3,
    category: "tools",
    platforms: ["desktop", "github"],
    accentColor: "#334155",
    icon: "monitor",
    highlight: { en: "2560×1600 · 60fps · Swift", id: "2560×1600 · 60fps · Swift" },
    title: "TabDisplay",
    meta: { en: "macOS menu bar app", id: "Aplikasi menu bar macOS" },
    oneLiner: {
      en: "Use an Android tablet as an extended display for macOS over USB or Wi-Fi—Menu bar Swift app using ScreenCaptureKit & VideoToolbox H.264 to Chrome WebCodecs, with touch and S Pen input.",
      id: "Gunakan tablet Android sebagai layar tambahan macOS lewat USB atau Wi-Fi—aplikasi menu bar Swift memakai ScreenCaptureKit & VideoToolbox H.264 ke Chrome WebCodecs, lengkap dengan input sentuh dan S Pen.",
    },
    stack: ["Swift", "ScreenCaptureKit", "VideoToolbox", "WebCodecs", "ADB"],
    badges: ["solo"],
    links: {
      repos: [{ label: REPO, url: gh("seppam/TabDisplay") }],
      readme: gh("seppam/TabDisplay#readme"),
    },
    images: [
      {
        src: "/work/tabdisplay/tablet.webp",
        alt: {
          en: "macOS desktop extended onto a Galaxy Tab S8 over Chrome with a handwritten note using the S Pen",
          id: "Desktop macOS yang diperluas ke Galaxy Tab S8 lewat Chrome dengan catatan tulisan tangan menggunakan S Pen",
        },
        kind: "desktop",
        width: 720,
        height: 450,
      },
    ],
  },
  {
    slug: "msp-ops-copilot",
    tier: 2,
    order: 4,
    category: "ai",
    platforms: ["ai", "cli", "github"],
    accentColor: "#6366f1",
    icon: "headset",
    highlight: { en: "24/26 top-1 RAG · 66 tests", id: "24/26 top-1 RAG · 66 tes" },
    title: "MSP Ops Copilot",
    meta: { en: "AI service desk", id: "Service desk AI" },
    oneLiner: {
      en: "AI-assisted application support desk over Odoo 19, an MCP server, and n8n: retrieves Indonesian SLA/access rules with Gemini embeddings, validates triage via Pydantic, and enforces safety guards.",
      id: "Service desk dukungan aplikasi berbantuan AI di atas Odoo 19, server MCP, dan n8n: mengambil aturan SLA/akses berbahasa Indonesia lewat embedding Gemini, memvalidasi triase dengan Pydantic, dan menegakkan guard keamanan.",
    },
    stack: ["Python", "Odoo 19", "MCP", "Chroma", "n8n"],
    badges: ["solo"],
    links: {
      repos: [{ label: REPO, url: gh("seppam/msp-ops-copilot") }],
      readme: gh("seppam/msp-ops-copilot#readme"),
    },
  },
  {
    slug: "skill-automation-job",
    tier: 2,
    order: 5,
    category: "ai",
    platforms: ["cli", "ai", "github"],
    accentColor: "#0f766e",
    icon: "briefcase",
    highlight: { en: "Zero-dep Python · Agent Skill", id: "Python tanpa dependensi · Skill Agen" },
    title: "JobHunt",
    meta: { en: "CLI + Agent Skill", id: "CLI + Skill Agen" },
    oneLiner: {
      en: "Standard-library Python CLI and AI agent skill that pulls remote jobs from 6 official APIs, flags scams and hidden prompt injections, scores fit in SQLite, and drafts honest CV edits.",
      id: "CLI Python stdlib dan skill agen AI yang mengambil lowongan remote dari 6 API resmi, menandai penipuan serta prompt injection tersembunyi, menilai kecocokan di SQLite, dan menyusun draf penyesuaian CV secara jujur.",
    },
    stack: ["Python", "SQLite", "Agent Skill", "HTML"],
    badges: ["solo"],
    links: {
      repos: [{ label: REPO, url: gh("seppam/skill-automation-job") }],
      readme: gh("seppam/skill-automation-job#readme"),
    },
  },
  {
    slug: "tani-pintar",
    tier: 2,
    order: 6,
    category: "ai",
    platforms: ["web", "ai", "github"],
    accentColor: "#16a34a",
    icon: "sprout",
    highlight: { en: "4-agent pipeline · ID/EN", id: "Pipeline 4 agen · ID/EN" },
    title: "Tani Pintar",
    meta: { en: "AI crop advisor", id: "Penasihat tanaman AI" },
    oneLiner: {
      en: "Multimodal crop-health advisor for smallholder farmers: 4 sequential agents combine leaf photo diagnosis, Open-Meteo microclimate data, Google Search grounding, and strict chemical safety checks.",
      id: "Penasihat kesehatan tanaman multimodal untuk petani kecil: 4 agen berurutan menggabungkan diagnosis foto daun, data mikroklimat Open-Meteo, Google Search grounding, dan pemeriksaan keamanan pestisida.",
    },
    stack: ["TypeScript", "Gemini", "Open-Meteo", "Search Grounding"],
    badges: ["solo"],
    links: {
      repos: [{ label: REPO, url: gh("seppam/tani-pintar") }],
      readme: gh("seppam/tani-pintar#readme"),
    },
  },
  {
    slug: "bekal-pt",
    tier: 2,
    order: 7,
    category: "tools",
    platforms: ["web"],
    accentColor: "#ea580c",
    icon: "dumbbell",
    highlight: { en: "27 IK sims · 428 questions", id: "27 simulasi IK · 428 soal" },
    title: "Bekal PT",
    meta: { en: "Bilingual study app", id: "Aplikasi belajar dwibahasa" },
    oneLiner: {
      en: "Personal Trainer certification prep app (NASM, ACE, ACSM, NSCA, APKI) featuring 13 modules, 27 Remotion 2D inverse-kinematics movement simulations, 428 questions, and 81 Leitner flashcards.",
      id: "Aplikasi persiapan sertifikasi Personal Trainer (NASM, ACE, ACSM, NSCA, APKI) dengan 13 modul, 27 simulasi gerakan kinematika 2D Remotion, 428 soal, dan 81 flashcard Leitner.",
    },
    stack: ["React", "TypeScript", "Vite", "Remotion"],
    badges: ["solo", "browserDemo"],
    links: {
      demo: "https://bekal-pt.vercel.app",
      repoNote: {
        en: "Source repository is private; try the live bilingual study app in your browser.",
        id: "Repositori sumber bersifat privat; coba aplikasi belajar dwibahasa langsung di browser.",
      },
    },
  },
  {
    slug: "wms-distribution-center",
    tier: 2,
    order: 8,
    category: "systems",
    platforms: ["web", "github"],
    accentColor: "#1d4ed8",
    icon: "warehouse",
    highlight: { en: "Browser demo · .NET 9", id: "Demo browser · .NET 9" },
    title: "WMS Distribution Center",
    meta: { en: "Portfolio case study", id: "Studi kasus portofolio" },
    oneLiner: {
      en: "Warehouse management system for a distribution center: receiving, put-away, inventory, picking, packing and shipping, with role-based access and a Swagger-documented API. Fictional demo data. Try it in your browser (fictional data, no database), or run the full stack with Docker.",
      id: "Sistem manajemen gudang untuk pusat distribusi: penerimaan, put-away, inventori, picking, packing, dan pengiriman, dengan akses berbasis peran dan API yang didokumentasikan lewat Swagger. Data demo fiktif. Coba di browser (data fiktif, tanpa database), atau jalankan full stack dengan Docker.",
    },
    stack: [".NET 9", "React", "PostgreSQL"],
    badges: ["browserDemo"],
    links: { demo: "https://wms-distribution-center.vercel.app", repos: [{ label: REPO, url: gh("seppam/wms-distribution-center") }], readme: gh("seppam/wms-distribution-center#readme") },
    images: [
      {
        src: "/work/wms/dashboard.webp",
        alt: {
          en: "WMS Distribution Center dashboard with stock, receipts and outbound order counts, and recent receipts and orders (demo data)",
          id: "Dasbor WMS Distribution Center dengan jumlah stok, penerimaan, dan pesanan keluar, serta penerimaan dan pesanan terbaru (data demo)",
        },
        kind: "desktop",
        width: 720,
        height: 405,
      },
    ],
  },
  {
    slug: "b2b-order-management",
    tier: 2,
    order: 9,
    category: "systems",
    platforms: ["cli", "github"],
    accentColor: "#b45309",
    icon: "server",
    highlight: { en: "Spring Boot · JWT", id: "Spring Boot · JWT" },
    title: "B2B Order Management",
    meta: { en: "Backend API", id: "API backend" },
    oneLiner: {
      en: "Spring Boot REST service for business-to-business purchase workflows: JWT authentication, wallet-based micro-payments and transactional orders.",
      id: "Layanan REST Spring Boot untuk alur pembelian business-to-business: autentikasi JWT, pembayaran mikro berbasis wallet, dan pesanan transaksional.",
    },
    stack: ["Spring Boot", "JWT", "CI"],
    badges: [],
    links: { repos: [{ label: REPO, url: gh("seppam/b2b-order-management") }], readme: gh("seppam/b2b-order-management#readme") },
  },
  {
    slug: "clipgen",
    tier: 2,
    order: 10,
    category: "tools",
    platforms: ["desktop", "web", "github"],
    accentColor: "#db2777",
    icon: "scissors",
    highlight: { en: "Local-first · FFmpeg", id: "Local-first · FFmpeg" },
    title: "ClipGen",
    meta: { en: "Local-first tool", id: "Alat local-first" },
    oneLiner: {
      en: "Local-first video clipper: upload a long video, detect highlight moments with FFmpeg, and export short-form clips. No cloud AI or API keys.",
      id: "Pemotong video local-first: unggah video panjang, deteksi momen penting dengan FFmpeg, lalu ekspor klip pendek. Tanpa AI cloud maupun API key.",
    },
    stack: ["Node", "Express", "React", "FFmpeg"],
    badges: [],
    links: { repos: [{ label: REPO, url: gh("seppam/clipgen") }], readme: gh("seppam/clipgen#readme") },
    images: [
      {
        src: "/work/clipgen/editor.webp",
        alt: {
          en: "ClipGen editor showing a timeline with two detected highlight segments and the export options",
          id: "Editor ClipGen yang menampilkan timeline dengan dua segmen sorotan terdeteksi dan opsi ekspor",
        },
        kind: "desktop",
        width: 720,
        height: 405,
      },
    ],
  },
  {
    slug: "medialert-network",
    tier: 2,
    order: 11,
    category: "systems",
    platforms: ["web", "github"],
    isHackathon: true,
    accentColor: "#dc2626",
    icon: "heart-pulse",
    highlight: { en: "Real-time · Socket.io", id: "Real-time · Socket.io" },
    title: "MediAlert Network",
    meta: { en: "Hackathon demo", id: "Demo hackathon" },
    oneLiner: {
      en: "Real-time hospital capacity dashboard and specialist-aware ambulance routing demo. Fictional data; not a medical device and no medical advice.",
      id: "Dashboard kapasitas rumah sakit real-time dan demo rute ambulans yang memperhitungkan spesialis. Data fiktif; bukan alat medis dan bukan nasihat medis.",
    },
    stack: ["TypeScript", "Next.js", "Socket.io"],
    badges: [],
    links: { repos: [{ label: REPO, url: gh("seppam/medialert-network") }], readme: gh("seppam/medialert-network#readme") },
    images: [
      {
        src: "/work/medialert/dashboard.webp",
        alt: {
          en: "MediAlert dispatch dashboard with active incidents, hospitals online and ER bed counts (fictional data)",
          id: "Dasbor dispatch MediAlert dengan insiden aktif, rumah sakit online, dan jumlah tempat tidur IGD (data fiktif)",
        },
        kind: "desktop",
        width: 720,
        height: 405,
      },
    ],
  },
  {
    slug: "legalkilat",
    tier: 2,
    order: 12,
    category: "ai",
    platforms: ["web", "ai", "github"],
    isHackathon: true,
    accentColor: "#0369a1",
    icon: "scale",
    highlight: { en: "RAG · Guardrails", id: "RAG · Guardrails" },
    title: "LegalKilat",
    meta: { en: "Hackathon prototype (participant)", id: "Prototipe hackathon (peserta)" },
    oneLiner: {
      en: "Compliance assistant (in Indonesian) for SMEs applying for KUR credit and exporting: calculator, proposal check and retrieval-augmented Q&A. A prototype, not legal or financial advice.",
      id: "Asisten kepatuhan (dalam bahasa Indonesia) untuk UMKM yang mengajukan kredit KUR dan mengekspor: kalkulator, pemeriksaan proposal, dan tanya jawab berbasis retrieval. Prototipe, bukan nasihat hukum atau keuangan.",
    },
    stack: ["Express", "RAG", "Guardrails"],
    badges: [],
    links: { repos: [{ label: REPO, url: gh("seppam/LegalKilat") }], readme: gh("seppam/LegalKilat#readme") },
    images: [
      {
        src: "/work/legalkilat/kur.webp",
        alt: {
          en: "LegalKilat KUR credit module in Indonesian with an instalment calculator and the list of required documents",
          id: "Modul kredit KUR LegalKilat dengan kalkulator angsuran dan daftar berkas persyaratan",
        },
        kind: "desktop",
        width: 720,
        height: 405,
      },
    ],
  },

  // Tier 3: one line each, collapsed. Not shown as Live, even when the link works.
  {
    slug: "stellarnest",
    tier: 3,
    order: 1,
    platforms: ["web", "github"],
    isHackathon: true,
    accentColor: "#0ea5e9",
    icon: "globe",
    title: "StellarNest",
    meta: {
      en: "Prototype, not submitted · APAC Stellar Hackathon, Jul 2026",
      id: "Prototipe, tidak dikirim · APAC Stellar Hackathon, Jul 2026",
    },
    oneLiner: {
      en: "Cross-border payments prototype on Stellar testnet (React 19, Firebase).",
      id: "Prototipe pembayaran lintas negara di Stellar testnet (React 19, Firebase).",
    },
    stack: [],
    badges: ["prototype"],
    links: { repos: [{ label: REPO, url: gh("seppam/stellarnest") }] },
    images: [
      {
        src: "/work/stellarnest/dashboard.webp",
        alt: {
          en: "StellarNest prototype on a phone: balance, a pending claim and recent activity (demo data, Stellar testnet)",
          id: "Prototipe StellarNest di ponsel: saldo, klaim tertunda, dan aktivitas terbaru (data demo, Stellar testnet)",
        },
        kind: "mobile",
        width: 280,
        height: 450,
      },
    ],
  },
  {
    slug: "executive-ledger",
    tier: 3,
    order: 2,
    platforms: ["web", "ai", "github"],
    accentColor: "#475569",
    icon: "wallet",
    title: "Executive Ledger",
    meta: { en: "Expense tracker", id: "Pencatat pengeluaran" },
    oneLiner: {
      en: "Personal expense tracker with AI spending insights and PDF/CSV reports.",
      id: "Pencatat pengeluaran pribadi dengan wawasan belanja berbasis AI dan laporan PDF/CSV.",
    },
    stack: [],
    badges: [],
    links: { live: "https://seppam.github.io/executive-ledger/", repos: [{ label: REPO, url: gh("seppam/executive-ledger") }] },
  },
  {
    slug: "motocare-astrapay",
    tier: 3,
    order: 3,
    platforms: ["web", "github"],
    isHackathon: true,
    accentColor: "#0284c7",
    icon: "wrench",
    title: "MotoCare AstraPay",
    meta: { en: "AstraPay Hackathon prototype", id: "Prototipe AstraPay Hackathon" },
    oneLiner: {
      en: "Motorcycle service booking app with AstraPay QRIS payment flow.",
      id: "Aplikasi pemesanan servis motor dengan alur pembayaran QRIS AstraPay.",
    },
    stack: [],
    badges: [],
    links: { live: "https://seppam.github.io/motocare-astrapay/", repos: [{ label: REPO, url: gh("seppam/motocare-astrapay") }] },
  },
  {
    slug: "pos-astrapay",
    tier: 3,
    order: 4,
    platforms: ["web", "github"],
    isHackathon: true,
    accentColor: "#2563eb",
    icon: "store",
    title: "POS AstraPay (Mitra Pintar)",
    meta: { en: "AstraPay Hackathon prototype", id: "Prototipe AstraPay Hackathon" },
    oneLiner: {
      en: "Mobile and web point-of-sale for small merchants, built against the AstraPay sandbox.",
      id: "Point-of-sale mobile dan web untuk pedagang kecil, dibangun dengan sandbox AstraPay.",
    },
    stack: [],
    badges: [],
    links: { live: "https://pos-astrapay.vercel.app", repos: [{ label: REPO, url: gh("seppam/pos-astrapay") }] },
    images: [
      {
        src: "/work/pos-astrapay/dashboard.webp",
        alt: {
          en: "POS AstraPay merchant dashboard in Indonesian with a simulation-mode banner, QRIS revenue and stock levels (demo data)",
          id: "Dasbor merchant POS AstraPay dengan banner mode simulasi, pendapatan QRIS, dan tingkat stok (data demo)",
        },
        kind: "desktop",
        width: 720,
        height: 450,
      },
    ],
  },
  {
    slug: "job-personal-assistant",
    tier: 3,
    order: 5,
    platforms: ["web", "ai", "github"],
    accentColor: "#6d28d9",
    icon: "sparkles",
    title: "Job Personal Assistant",
    meta: { en: "Built on VeriHire", id: "Dibangun di atas VeriHire" },
    oneLiner: {
      en: "AI assistant for job seekers: CV analysis and job-posting fraud checks.",
      id: "Asisten AI untuk pencari kerja: analisis CV dan pemeriksaan penipuan lowongan.",
    },
    stack: [],
    badges: [],
    links: { live: "https://job-personal-assistant.vercel.app", repos: [{ label: REPO, url: gh("seppam/job-personal-assistant") }] },
    images: [
      {
        src: "/work/jpa/pipeline.webp",
        alt: {
          en: "Job Personal Assistant application pipeline board with five stages (sample companies)",
          id: "Papan pipeline lamaran Job Personal Assistant dengan lima tahap (perusahaan contoh)",
        },
        kind: "desktop",
        width: 720,
        height: 450,
      },
    ],
  },
  {
    slug: "job-automation-studio",
    tier: 3,
    order: 6,
    platforms: ["cli", "ai", "github"],
    accentColor: "#4b5563",
    icon: "terminal",
    title: "Job Automation Studio",
    meta: { en: "No-code generator", id: "Generator tanpa kode" },
    oneLiner: {
      en: "Generates personalised job-application automation scripts from three questions.",
      id: "Membuat skrip otomasi lamaran kerja yang dipersonalisasi dari tiga pertanyaan.",
    },
    stack: [],
    badges: [],
    links: { repos: [{ label: REPO, url: gh("seppam/job-automation-studio") }] },
  },
  {
    slug: "bisa-fit",
    tier: 3,
    order: 7,
    platforms: ["web", "ai", "github"],
    accentColor: "#15803d",
    icon: "dumbbell",
    title: "BisaFit.AI",
    meta: { en: "Fitness and nutrition assistant", id: "Asisten kebugaran dan nutrisi" },
    oneLiner: {
      en: "Fitness, localised nutrition and shift-work circadian planning assistant.",
      id: "Asisten kebugaran, nutrisi lokal, dan perencanaan sirkadian untuk pekerja shift.",
    },
    stack: [],
    badges: [],
    links: { repos: [{ label: REPO, url: gh("seppam/bisa-fit") }] },
  },
];

export const byTier = (t: 1 | 2 | 3) =>
  projects.filter((p) => p.tier === t).sort((a, b) => a.order - b.order);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const caseStudyProjects = () => projects.filter((p) => p.caseStudy);
