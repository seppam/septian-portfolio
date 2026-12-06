// Long-form case-study text, keyed by project slug, one { en, id } per case study.
// Facts only; every number here comes from the repo READMEs, the CV or 00-MASTER-PLAN.md.
import type { Loc } from "./i18n";

export type CaseStudy = {
  role: string; // facts sidebar
  team: string;
  time: string;
  problem: string[];
  myRole: { did: string[]; others?: string };
  approach: string[];
  decisions: { title: string; text: string }[];
  results: string[];
  learned: string[];
};

export const caseStudies: Record<string, Loc<CaseStudy>> = {
  opspilot: {
    en: {
      role: "Solo engineer",
      team: "Solo",
      time: "Nov 2026",
      problem: [
        "When a microservice alerts at 2 a.m., engineers spend most of their time jumping between Prometheus, Loki, Jaeger, deploy logs, and database state to separate real root causes from noisy downstream symptoms.",
        "OpsPilot was built to practice the full reliability engineering loop: a realistic system to observe, k6 load testing, 15 injectable chaos failures, a budgeted investigation agent with read-only MCP tools, a human-approval UI, and a 210-run evaluation harness.",
      ],
      myRole: {
        did: [
          "Built the entire Warung Cepat demo stack (FastAPI order API, Redis queue worker, Postgres + pgvector, payment mock, Toxiproxy) and its Prometheus, Loki, Jaeger, and Grafana observability pipeline.",
          "Implemented the LangGraph investigation agent with deterministic triage, runbook-scoped MCP read-only tools, token/step budgets, and a Groq -> Gemini -> OpenRouter fallback chain.",
          "Built the OpsPilot review UI, the allowlisted action runner with audit trail, k6 load tests (finding and fixing an HTTP-layer bottleneck), and the 14-case chaos evaluation harness.",
        ],
      },
      approach: [
        "Alertmanager fires a webhook to OpsPilot when a threshold breaches. Before calling any LLM, deterministic triage collects an initial evidence pack and selects the matching runbook's tool allowlist.",
        "The LangGraph agent investigates within strict step and token budgets, writes a structured diagnosis with cited evidence and proposed remediations, and waits for a human operator to approve or reject before the separate action runner executes anything.",
      ],
      decisions: [
        {
          title: "Read-only MCP tools + separate allowlisted action runner",
          text: "The LLM agent never gets write credentials or shell access. Every remediation (restarting a worker, toggling a feature flag, clearing a stuck state) must be approved in the review UI and executed by an allowlisted runner with an audit log.",
        },
        {
          title: "Deterministic triage pack before the agent loop",
          text: "In the 210-run evaluation, removing the deterministic triage evidence pack (variant V4) spiked median token usage from 4,279 to 14,646 tokens and doubled latency from 4.1 s to 8.4 s while slightly lowering accuracy.",
        },
        {
          title: "Measuring memory honestly",
          text: "The pgvector incident-memory variant (V1 vs V5) showed that in all 210 runs, no prior retrieval cleared the similarity threshold—meaning memory had zero effect in this benchmark. Recording negative results prevented overclaiming.",
        },
      ],
      results: [
        "210 scored evaluation runs (14 chaos cases × 5 variants × 3 rounds): V1 achieved 75.0% accuracy with a median of 4,279 tokens, 4.1 s latency, and $0.00023 per correct diagnosis.",
        "Load test fix on 6 CPUs: p95 latency at 600 req/s dropped from 197.1 ms to 78.8 ms (p50 from 35.4 ms to 4.7 ms, 0.0% 5xx); 10-minute 200 req/s soak passed 120,001 requests with zero restarts.",
        "Offline CI runs ruff, unit tests with fake models and recorded tool outputs, promtool/amtool validation, and a full Docker Compose smoke test.",
      ],
      learned: [
        "Pre-fetching structured triage evidence before handing off to an LLM saves ~3× tokens and halves latency compared to letting the agent discover everything from scratch.",
        "Next: expand the chaos corpus with multi-service cascading faults and test tighter confidence calibration so confident-wrong diagnoses drop.",
      ],
    },
    id: {
      role: "Engineer tunggal",
      team: "Solo",
      time: "Nov 2026",
      problem: [
        "Saat alert microservis berbunyi dini hari, engineer menghabiskan sebagian besar waktu berpindah antara Prometheus, Loki, Jaeger, log deploy, dan status database untuk membedakan akar masalah dari gejala turunan.",
        "OpsPilot dibangun untuk melatih siklus penuh reliability engineering: sistem yang diamati, load test k6, 15 kegagalan chaos yang bisa disuntikkan, agen investigasi beranggaran token dengan tool MCP read-only, UI persetujuan manusia, serta evaluasi 210 run.",
      ],
      myRole: {
        did: [
          "Membangun seluruh stack demo Warung Cepat (API order FastAPI, worker antrean Redis, Postgres + pgvector, payment mock, Toxiproxy) beserta pipeline observabilitas Prometheus, Loki, Jaeger, dan Grafana.",
          "Mengimplementasikan agen investigasi LangGraph dengan triase deterministik, tool MCP read-only sesuai runbook, anggaran token/langkah, serta rantai fallback Groq -> Gemini -> OpenRouter.",
          "Membangun UI tinjauan OpsPilot, action runner ber-allowlist dengan jejak audit, load test k6 (menemukan dan memperbaiki bottleneck lapisan HTTP), serta harness evaluasi 14 kasus chaos.",
        ],
      },
      approach: [
        "Alertmanager mengirim webhook ke OpsPilot saat ambang batas terlampaui. Sebelum memanggil LLM, triase deterministik mengumpulkan paket bukti awal dan memilih daftar tool sesuai runbook.",
        "Agen LangGraph melakukan investigasi dalam batas langkah dan token yang ketat, menulis diagnosis terstruktur dengan bukti yang dikutip serta usulan remediasi, lalu menunggu operator manusia menyetujui atau menolak sebelum action runner mengeksekusi apa pun.",
      ],
      decisions: [
        {
          title: "Tool MCP read-only + action runner ber-allowlist terpisah",
          text: "Agen LLM tidak pernah memegang kredensial tulis atau akses shell. Setiap remediasi harus disetujui di UI tinjauan dan dijalankan oleh runner terpisah yang hanya menerima aksi dalam allowlist.",
        },
        {
          title: "Paket triase deterministik sebelum loop agen",
          text: "Pada evaluasi 210 run, menghapus paket bukti triase (varian V4) melonjakkan median token dari 4.279 ke 14.646 token dan menggandakan latensi dari 4,1 detik ke 8,4 detik.",
        },
        {
          title: "Mencatat hasil memori secara jujur",
          text: "Pada seluruh 210 run, tidak ada pengambilan memori pgvector yang melewati ambang kemiripan, sehingga memori tidak memberi efek di benchmark ini. Mencatat hasil negatif menjaga klaim tetap jujur.",
        },
      ],
      results: [
        "210 run evaluasi (14 kasus chaos × 5 varian × 3 putaran): V1 mencapai akurasi 75,0% dengan median 4.279 token, latensi 4,1 detik, dan biaya $0,00023 per diagnosis benar.",
        "Perbaikan load test pada 6 CPU: latensi p95 di 600 req/s turun dari 197,1 ms ke 78,8 ms (p50 35,4 ms ke 4,7 ms, 0,0% 5xx); uji rendam 10 menit di 200 req/s melayani 120.001 permintaan tanpa restart.",
        "CI offline menjalankan ruff, tes unit dengan model palsu, validasi promtool/amtool, serta smoke test Docker Compose.",
      ],
      learned: [
        "Mengumpulkan bukti triase terstruktur secara deterministik sebelum menyerahkan ke LLM menghemat ~3× token dan memangkas latensi hingga separuhnya.",
        "Berikutnya: memperluas korpus chaos dengan kegagalan berantai multi-layanan dan kalibrasi keyakinan agar diagnosis yang salah tetapi percaya diri berkurang.",
      ],
    },
  },
  simpang: {
    en: {
      role: "Solo engineer",
      team: "Solo",
      time: "Oct–Nov 2026",
      problem: [
        "Applications calling multiple LLM providers quickly accumulate duplicated retry logic, unmeasured token spend, and prompt changes shipped without knowing whether accuracy improved or regressed.",
        "Simpang (Indonesian for junction) provides one governed OpenAI-compatible gateway where tenant quotas, multi-provider fallback, RAG drivers, shadow traffic, and CI-gated evaluations live in one place.",
      ],
      myRole: {
        did: [
          "Designed and built the Fastify + TypeScript `/v1/chat/completions` gateway, SSE streaming with usage chunks, vendor error classification, circuit breakers, and routing catalog (`fast`, `quality`, `cheap`, `local`).",
          "Built per-tenant SHA-256 API keys, monthly token quota enforcement, Postgres + pgvector HNSW RAG, versioned agent drivers (`stable` / `canary`) with background shadow traffic, and the Vue 3 OAuth2/RBAC operator console.",
          "Created the deterministic evaluation harness (`npm run eval:gate`), Dockerfile, and Kubernetes Helm chart with migration hooks and probes.",
        ],
      },
      approach: [
        "Clients send standard OpenAI SDK requests to `/v1/chat/completions` or invoke versioned drivers via `/v1/drivers/:name/invoke`. Simpang authenticates the tenant key, checks monthly token caps before any upstream call, and routes through the catalog with automatic fallback.",
        "Every provider attempt writes a `usage_events` row with tokens, latency, and cost. A configurable sample of `stable` driver calls is replayed asynchronously on `canary`, storing agreement, latency, and cost deltas in `shadow_runs`.",
      ],
      decisions: [
        {
          title: "Evaluations on the real production code path",
          text: "Rather than evaluating prompts in a separate notebook, `npm run eval` runs the exact driver, retriever, and schema validator code path used in production and blocks canary promotion in CI if metrics regress.",
        },
        {
          title: "Graders are code and need error analysis too",
          text: "Between eval rounds r1 and r2, a reader flagged whether v2's jump was real or grader noise. Auditing failing outputs and adding `eval:regrade` proved a real grader bug on missing-info scoring and kept metrics trustworthy.",
        },
        {
          title: "Explicit vendor error classification",
          text: "Upstream failures are normalized into bad_request, not_found, auth, rate_limit, server, timeout, network, or aborted—so retired models fail fast with 400/404 instead of burning fallback retries.",
        },
      ],
      results: [
        "Ticket-triage driver (v1 -> v2 on Groq gpt-oss-20b): task success rose from 10% to 33%, priority accuracy from 27% to 50%, missing-info F1 from 0.23 to 0.52, and cost per completed task dropped 3× ($0.000612 -> $0.000195).",
        "Portfolio-QA driver (18 questions incl. 5 declines/injections): 94.4% overall task success (51/54) and 100% excluding rate-limit errors (51/51).",
        "Unit and integration test suite running against isolated Postgres test databases, plus Kubernetes Helm chart verified on `kind`.",
      ],
      learned: [
        "Cost per completed task is a far more useful metric than raw token price: a cheaper prompt that fails validation costs more per success than a slightly longer one that passes on the first try.",
        "Next: add semantic caching for repeated read-only queries and expand multi-region provider latency tracking.",
      ],
    },
    id: {
      role: "Engineer tunggal",
      team: "Solo",
      time: "Okt–Nov 2026",
      problem: [
        "Aplikasi yang memanggil banyak provider LLM cepat menumpuk logika retry yang terduplikasi, biaya token yang tidak terukur, dan perubahan prompt yang dirilis tanpa tahu apakah akurasinya naik atau turun.",
        "Simpang menyediakan satu gateway kompatibel OpenAI yang terkelola: kuota tenant, fallback multi-provider, driver RAG, traffic shadow, dan evaluasi ber-gerbang CI berada di satu tempat.",
      ],
      myRole: {
        did: [
          "Merancang dan membangun gateway `/v1/chat/completions` dengan Fastify + TypeScript, streaming SSE dengan usage chunk, klasifikasi error vendor, circuit breaker, dan katalog routing (`fast`, `quality`, `cheap`, `local`).",
          "Membangun kunci API tenant SHA-256, penegakan kuota token bulanan, RAG Postgres + pgvector HNSW, driver agen berversi (`stable` / `canary`) dengan traffic shadow, serta konsol operator Vue 3 dengan OAuth2/RBAC.",
          "Membuat harness evaluasi deterministik (`npm run eval:gate`), Dockerfile, dan Helm chart Kubernetes lengkap dengan hook migrasi dan probe.",
        ],
      },
      approach: [
        "Klien mengirim permintaan OpenAI SDK standar ke `/v1/chat/completions` atau memanggil driver berversi lewat `/v1/drivers/:name/invoke`. Simpang memverifikasi kunci tenant, memeriksa kuota bulanan sebelum memanggil upstream, lalu melakukan routing dengan fallback otomatis.",
        "Setiap percobaan ke provider mencatat baris `usage_events` berisi token, latensi, dan biaya. Sampel panggilan driver `stable` diputar ulang secara asinkron pada `canary`, lalu menyimpan selisih kesepakatan, latensi, dan biaya di `shadow_runs`.",
      ],
      decisions: [
        {
          title: "Evaluasi pada jalur kode produksi yang sesungguhnya",
          text: "Alih-alih mengevaluasi prompt di notebook terpisah, `npm run eval` menjalankan jalur driver, retriever, dan validator skema yang sama persis dengan produksi dan menahan promosi canary di CI jika metrik turun.",
        },
        {
          title: "Grader adalah kode yang juga butuh analisis error",
          text: "Di antara putaran evaluasi r1 dan r2, audit terhadap output yang gagal menemukan bug pada penilaian missing-info. Menambahkan `eval:regrade` memastikan setiap angka metrik bisa dipertanggungjawabkan.",
        },
        {
          title: "Klasifikasi error vendor yang eksplisit",
          text: "Kegagalan upstream dinormalisasi menjadi bad_request, not_found, auth, rate_limit, server, timeout, network, atau aborted—sehingga model yang sudah pensiun gagal cepat tanpa memboroskan retry fallback.",
        },
      ],
      results: [
        "Driver ticket-triage (v1 -> v2 pada Groq gpt-oss-20b): keberhasilan tugas naik dari 10% ke 33%, akurasi prioritas dari 27% ke 50%, F1 info kurang dari 0,23 ke 0,52, dan biaya per tugas turun 3× ($0,000612 -> $0,000195).",
        "Driver portfolio-QA (18 pertanyaan termasuk 5 penolakan/injeksi): 94,4% keberhasilan total (51/54) dan 100% di luar error rate-limit (51/51).",
        "Rangkaian tes unit dan integrasi terhadap database Postgres uji terisolasi, serta Helm chart Kubernetes yang diverifikasi di `kind`.",
      ],
      learned: [
        "Biaya per tugas yang berhasil jauh lebih bermakna daripada harga per token: prompt murah yang sering gagal validasi jauh lebih mahal per keberhasilan.",
        "Berikutnya: menambah cache semantik untuk kueri read-only yang berulang dan pelacakan latensi provider lintas wilayah.",
      ],
    },
  },
  ursset: {
    en: {
      role: "Solo builder",
      team: "Solo",
      time: "Ethereum Jakarta Hackathon 2026 (participant), Oct 2026",
      problem: [
        "Renting out or co-owning a house is closed to small investors. On fractional platforms money is often locked up and investors have to trust the operator's rent reports. Crypto products add wallets, gas and seed phrases on top.",
        "URSSET tries to hide the blockchain from the user while keeping the facts that matter verifiable onchain.",
      ],
      myRole: {
        did: [
          "Everything: the Solidity contracts, the Foundry test suite, the Next.js app, the API routes, the bilingual ID/EN interface and the deployment.",
          "Sign-in uses Privy embedded wallets (email or Google), so there is no seed phrase and no gas for the user.",
        ],
        others: "Third-party pieces are credited in the repo README: Scaffold-ETH 2, OpenZeppelin, Foundry, Privy.",
      },
      approach: [
        "A Next.js app for investors and a server for the operator talk to contracts on Robinhood Chain Testnet. A factory lists a property in one transaction by deploying and wiring four contracts; three more are shared. That is the 7 contract types in the diagram.",
        "Every rent deposit and its pro-rata split is an onchain event, and each transaction in the UI links to the explorer as proof.",
      ],
      decisions: [
        {
          title: "KYC allow-list inside the token contract",
          text: "Units can only move between wallets verified in the KYCRegistry. A transfer to an unverified wallet is rejected by the contract, not by the app. This is an allow-list, not a claim of regulatory compliance.",
        },
        {
          title: "Non-custodial resale and pro-rata rent",
          text: "Resale happens through a marketplace contract between verified investors at a price the seller sets, and the seller keeps earning rent while listed. Rent is split by units held.",
        },
        {
          title: "What I would change",
          text: "The test token skips the approve step so a purchase is one transaction; a production setup would use a licensed payment provider and normal approvals. A single operator key can verify wallets, mint test Rupiah and deposit rent; production needs real KYC and rent from the SPV's bank account. Rent is split with a snapshot at deposit time, which a buyer could game, and I have no contract-level fix for it yet.",
        },
      ],
      results: [
        "45 Foundry tests, covering the factory, KYC, sale, rent and marketplace, plus property-based invariants.",
        "7 Solidity contract types, deployed to Robinhood Chain Testnet.",
        "Bilingual (Indonesian and English) live demo, with pitch and demo videos.",
        "Scope is honest: a hackathon entry on a test network, with test Rupiah. I took part; I claim no placement.",
      ],
      learned: [
        "Writing the limits down (the repo has a Limits section and a security review that is explicitly not a third-party audit) made the demo easier to defend.",
        "Next: a pilot with one real boarding house, a sandbox application, a licensed payment partner.",
      ],
    },
    id: {
      role: "Builder tunggal",
      team: "Solo",
      time: "Ethereum Jakarta Hackathon 2026 (peserta), Okt 2026",
      problem: [
        "Menyewakan atau memiliki rumah bersama masih tertutup bagi investor kecil. Di platform kepemilikan fraksional, dana sering terkunci dan investor harus percaya pada laporan sewa dari operator. Produk kripto menambah beban lain: wallet, gas, dan seed phrase.",
        "URSSET berusaha menyembunyikan blockchain dari pengguna, sambil tetap membuat hal-hal yang penting bisa diverifikasi onchain.",
      ],
      myRole: {
        did: [
          "Semuanya: kontrak Solidity, rangkaian tes Foundry, aplikasi Next.js, API route, antarmuka dwibahasa ID/EN, dan deployment.",
          "Proses masuk memakai wallet tertanam Privy (email atau Google), jadi pengguna tidak perlu seed phrase dan tidak membayar gas.",
        ],
        others: "Komponen pihak ketiga dicantumkan di README repo: Scaffold-ETH 2, OpenZeppelin, Foundry, Privy.",
      },
      approach: [
        "Aplikasi Next.js untuk investor dan server untuk operator berkomunikasi dengan kontrak di Robinhood Chain Testnet. Sebuah factory mendaftarkan properti dalam satu transaksi dengan men-deploy dan menghubungkan empat kontrak; tiga kontrak lainnya dipakai bersama. Itulah 7 jenis kontrak pada diagram.",
        "Setiap setoran sewa dan pembagian pro ratanya tercatat sebagai event onchain, dan setiap transaksi di antarmuka tertaut ke explorer sebagai buktinya.",
      ],
      decisions: [
        {
          title: "Allow-list KYC di dalam kontrak token",
          text: "Unit hanya bisa berpindah antar wallet yang terverifikasi di KYCRegistry. Transfer ke wallet yang belum terverifikasi ditolak oleh kontrak, bukan oleh aplikasi. Ini allow-list, bukan klaim kepatuhan regulasi.",
        },
        {
          title: "Jual kembali non-custodial dan sewa pro rata",
          text: "Jual kembali berlangsung lewat kontrak marketplace antar investor terverifikasi dengan harga yang ditetapkan penjual, dan penjual tetap menerima sewa selama unitnya terdaftar di marketplace. Sewa dibagi berdasarkan jumlah unit yang dimiliki.",
        },
        {
          title: "Yang akan saya ubah",
          text: "Token uji melewati langkah approve sehingga pembelian cukup satu transaksi; untuk produksi, saya akan memakai penyedia pembayaran berlisensi dan approval yang normal. Satu kunci operator bisa memverifikasi wallet, mencetak Rupiah uji, dan menyetor sewa; produksi membutuhkan KYC sungguhan dan sewa dari rekening bank SPV. Sewa dibagi dengan snapshot saat setoran, yang bisa dimanipulasi pembeli, dan saya belum punya solusi di level kontrak untuk itu.",
        },
      ],
      results: [
        "45 tes Foundry yang mencakup factory, KYC, penjualan, sewa, dan marketplace, ditambah invariant berbasis properti.",
        "7 jenis kontrak Solidity, di-deploy ke Robinhood Chain Testnet.",
        "Demo live dwibahasa (Indonesia dan Inggris), dengan video pitch dan demo.",
        "Lingkupnya apa adanya: karya hackathon di jaringan uji, dengan Rupiah uji. Saya berpartisipasi; saya tidak mengklaim peringkat apa pun.",
      ],
      learned: [
        "Menuliskan batasan secara terbuka (repo punya bagian Limits dan tinjauan keamanan yang secara jelas bukan audit pihak ketiga) membuat demo lebih mudah dipertanggungjawabkan.",
        "Berikutnya: pilot dengan satu kos sungguhan, pengajuan sandbox, dan mitra pembayaran berlisensi.",
      ],
    },
  },
  gameforge: {
    en: {
      role: "Backend and multi-agent AI orchestration",
      team: "Team of 4, remote",
      time: "MAXY Academy Project Sprint for KADA alumni, 7 to 18 Sep 2026",
      problem: [
        "People who are not programmers cannot turn a game idea into something playable. GameForge AI takes a plain-English description and produces a 2D browser game.",
      ],
      myRole: {
        did: [
          "Backend and multi-agent AI orchestration; 25 of 61 commits in a teammate's repository.",
          "Areas I worked on: the spec, asset-mapper, coder and debug agents, the multi-provider LLM fallback, the Kenney asset pipeline, the Supabase schema and generation stability.",
        ],
        others: "My three teammates worked on the rest of the product. The code lives in a teammate's repository (devinfebrian/GameForge), so I link it as the team repo, not mine.",
      },
      approach: [
        "A prompt goes to /api/generate, which streams progress over SSE while a pipeline runs: the spec agent writes a game requirements document, the asset mapper matches entities and sounds to curated CC0 Kenney assets or procedural sound presets, and the coder agent writes a short Phaser 4 scene.",
        "Results are stored in Supabase, previewed in an isolated sandbox and published at a play URL. A debug agent can repair runtime errors. The highlighted boxes in the diagram are the orchestration I worked on.",
      ],
      decisions: [
        {
          title: "Provider fallback across all agents",
          text: "The admin panel can route all four agents through Claude, OpenAI, Gemini or Groq, with automatic failover, so one failing model does not stop a generation.",
        },
        {
          title: "Four agents with narrow jobs",
          text: "Spec, asset mapping, coding and debugging are separate agents. The coder agent writes short Phaser 4 scene code (typically under 200 lines, per the repo README) on top of a pre-injected engine layer instead of writing physics from scratch.",
        },
        {
          title: "What I would change, and what is still in progress",
          text: "GameForge AI still needs improvement. It works end to end and I am happy with what a team of four delivered in two weeks, but I do not consider it finished. The agent orchestration is the part I would keep improving first. I have not listed specific fixes here because I have not scoped them yet and do not want to guess.",
        },
      ],
      results: [
        "Live app: game-forge-rho.vercel.app (sign-up required to generate).",
        "The team repository reports 430+ automated tests for the whole project.",
        "Delivered in a 2-week remote sprint with a team of 4.",
        "The screens below come from a local build of the team app; the short clip is silent and plays only when you press play.",
      ],
      learned: [
        "Working in a teammate's repository on a two-week clock meant agreeing on interfaces first and keeping my changes small and reviewable.",
      ],
    },
    id: {
      role: "Backend dan orkestrasi AI multi-agen",
      team: "Tim berempat, remote",
      time: "Sprint proyek MAXY Academy untuk alumni KADA, 7 sampai 18 Sep 2026",
      problem: [
        "Orang yang bukan programmer sulit mengubah ide game menjadi sesuatu yang bisa dimainkan. GameForge AI menerima deskripsi dalam bahasa Inggris biasa dan menghasilkan game 2D di browser.",
      ],
      myRole: {
        did: [
          "Backend dan orkestrasi AI multi-agen; 25 dari 61 commit di repositori rekan tim.",
          "Bagian yang saya kerjakan: agen spec, asset-mapper, coder, dan debug, fallback LLM multi-provider, pipeline aset Kenney, skema Supabase, dan stabilitas proses generate.",
        ],
        others: "Tiga rekan tim mengerjakan bagian produk lainnya. Kodenya ada di repositori rekan tim (devinfebrian/GameForge), jadi saya mencantumkannya sebagai repo tim, bukan repo saya.",
      },
      approach: [
        "Sebuah prompt dikirim ke /api/generate, yang mengirimkan progres secara streaming lewat SSE selama pipeline berjalan: agen spec menulis dokumen kebutuhan game, asset mapper mencocokkan entitas dan suara dengan aset Kenney CC0 pilihan atau preset suara prosedural, dan agen coder menulis scene Phaser 4 yang singkat.",
        "Hasilnya disimpan di Supabase, dipratinjau di sandbox terisolasi, dan dipublikasikan di URL untuk memainkannya. Agen debug dapat memperbaiki error saat runtime. Kotak yang disorot pada diagram adalah orkestrasi yang saya kerjakan.",
      ],
      decisions: [
        {
          title: "Fallback provider untuk semua agen",
          text: "Panel admin dapat mengarahkan keempat agen lewat Claude, OpenAI, Gemini, atau Groq, dengan failover otomatis, sehingga satu model yang gagal tidak menghentikan proses generate.",
        },
        {
          title: "Empat agen dengan tugas yang sempit",
          text: "Spec, pemetaan aset, penulisan kode, dan debugging adalah agen yang terpisah. Agen coder menulis kode scene Phaser 4 yang pendek (umumnya di bawah 200 baris, menurut README repo) di atas lapisan engine yang sudah disisipkan sebelumnya, alih-alih menulis fisika dari nol.",
        },
        {
          title: "Yang akan saya ubah, dan yang masih dalam pengerjaan",
          text: "GameForge AI masih perlu disempurnakan. Produknya berjalan dari awal sampai akhir dan saya puas dengan apa yang dihasilkan tim berempat dalam dua minggu, tetapi saya belum menganggapnya selesai. Orkestrasi agen adalah bagian yang akan saya perbaiki lebih dulu. Saya tidak mencantumkan perbaikan yang spesifik di sini karena belum saya petakan dan tidak ingin menebak-nebak.",
        },
      ],
      results: [
        "Demo live: game-forge-rho.vercel.app (perlu mendaftar untuk melakukan generate).",
        "Repositori tim melaporkan 430+ tes otomatis untuk seluruh proyek.",
        "Diselesaikan dalam sprint remote 2 minggu bersama tim berempat.",
        "Tampilan di bawah berasal dari build lokal aplikasi tim; klip singkatnya tanpa suara dan baru diputar saat Anda menekan putar.",
      ],
      learned: [
        "Bekerja di repositori rekan tim dengan tenggat dua minggu berarti menyepakati antarmuka lebih dulu dan menjaga perubahan saya tetap kecil dan mudah ditinjau.",
      ],
    },
  },
  verihire: {
    en: {
      role: "PM and Lead Developer",
      team: "Team of 5",
      time: "Korea ASEAN Digital Academy, Phase 3 Batch 3, Feb to Apr 2026 (250 hours)",
      problem: [
        "Job seekers receive scam postings and need honest feedback on their CVs. VeriHire analyses a CV and flags likely job scams.",
      ],
      myRole: {
        did: [
          "Project manager and team lead of a team of 5 in KADA Phase 3 Batch 3 (250 hours). I led the planning of the project.",
          "My main job was the backend. I built the Node.js and Express backend on MongoDB: JWT authentication, CV parsing and ATS analysis, and the Gemini and Elice AI integration (13 commits in seppam/verihire-backend).",
          "I also contributed to parts of the React frontend (React 19 and React Router): 6 of the 20 commits in timurboys112/verihire-capstone.",
        ],
        others: "The other four members worked on the remaining features and most of the frontend; the frontend repository lives under a teammate's account.",
      },
      approach: [
        "A React frontend (React Router) talks to a Node.js and Express backend with MongoDB for storage. The backend handles JWT authentication, CV parsing and ATS analysis, and calls the Gemini and Elice AI APIs.",
      ],
      decisions: [
        {
          title: "One Node service for authentication, CV analysis and AI integration",
          text: "The backend handles JWT authentication, CV parsing, ATS analysis and the AI integration in a single Node.js and Express service on MongoDB.",
        },
      ],
      results: [
        "Delivered inside the 250-hour KADA Phase 3 (Batch 3) programme, Feb to Apr 2026.",
        "Two public repositories: backend and frontend. No live URL; no ranking claim.",
        "It later became the base of my Job Personal Assistant experiment.",
      ],
      learned: [],
    },
    id: {
      role: "PM dan Lead Developer",
      team: "Tim berlima",
      time: "Korea ASEAN Digital Academy, Phase 3 Batch 3, Feb sampai Apr 2026 (250 jam)",
      problem: [
        "Pencari kerja menerima lowongan penipuan dan membutuhkan masukan yang jujur untuk CV mereka. VeriHire menganalisis CV dan menandai lowongan yang kemungkinan penipuan.",
      ],
      myRole: {
        did: [
          "Project manager dan team lead dalam tim berlima di KADA Phase 3 Batch 3 (250 jam). Saya memimpin perencanaan proyek.",
          "Tugas utama saya adalah backend. Saya membangun backend Node.js dan Express di atas MongoDB: autentikasi JWT, parsing CV dan analisis ATS, serta integrasi AI Gemini dan Elice (13 commit di seppam/verihire-backend).",
          "Saya juga berkontribusi pada sebagian frontend React (React 19 dan React Router): 6 dari 20 commit di timurboys112/verihire-capstone.",
        ],
        others: "Empat anggota lainnya mengerjakan fitur lainnya dan sebagian besar frontend; repositori frontend berada di akun seorang rekan tim.",
      },
      approach: [
        "Frontend React (React Router) berkomunikasi dengan backend Node.js dan Express dengan MongoDB sebagai penyimpanan. Backend menangani autentikasi JWT, parsing CV dan analisis ATS, serta memanggil API AI Gemini dan Elice.",
      ],
      decisions: [
        {
          title: "Satu layanan Node untuk autentikasi, analisis CV, dan integrasi AI",
          text: "Backend menangani autentikasi JWT, parsing CV, analisis ATS, dan integrasi AI dalam satu layanan Node.js dan Express di atas MongoDB.",
        },
      ],
      results: [
        "Diselesaikan dalam program KADA Phase 3 (Batch 3) selama 250 jam, Feb sampai Apr 2026.",
        "Dua repositori publik: backend dan frontend. Tanpa URL live; tanpa klaim peringkat.",
        "Kemudian menjadi dasar eksperimen Job Personal Assistant saya.",
      ],
      learned: [],
    },
  },
};
