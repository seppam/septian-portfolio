// Theme-aware, text-based SVG diagrams (colours come from CSS variables).
const box = { fill: "var(--surface)", stroke: "var(--border-strong)", strokeWidth: 1.5 } as const;
const mine = { fill: "var(--live-bg)", stroke: "var(--accent)", strokeWidth: 2 } as const;
const t = { fill: "var(--text)", fontSize: 15, fontFamily: "var(--font-geist-sans), system-ui, sans-serif" } as const;
const s = { ...t, fill: "var(--muted)", fontSize: 12.5 } as const;
const line = { stroke: "var(--muted)", strokeWidth: 1.5, fill: "none" } as const;

function Arrow({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return (
    <g {...line}>
      <path d={`M${x} ${y1} V${y2 - 4}`} />
      <path d={`M${x - 5} ${y2 - 9} L${x} ${y2 - 3} L${x + 5} ${y2 - 9}`} />
    </g>
  );
}

export function PipelineDiagram({ className = "", lang = "en" }: { className?: string; lang?: "en" | "id" }) {
  const L = (en: string, id: string) => (lang === "id" ? id : en);
  return (
    <svg
      viewBox="0 0 420 560"
      className={className}
      role="img"
      aria-label={L("GameForge pipeline: a prompt enters the Studio UI, the generate API streams to the spec agent, asset mapper and coder agent; results are stored in Supabase and shown in a sandboxed preview, with a debug agent repairing runtime errors. Provider fallback spans Claude, OpenAI, Gemini and Groq.", "Pipeline GameForge: prompt masuk ke UI Studio, API generate menyiarkan ke agen spec, asset mapper, dan agen coder; hasil disimpan di Supabase dan ditampilkan di pratinjau sandbox, dengan agen debug memperbaiki error runtime. Fallback provider mencakup Claude, OpenAI, Gemini, dan Groq.")}
    >
      <rect x="110" y="8" width="200" height="44" rx="10" {...box} />
      <text x="210" y="35" textAnchor="middle" {...t}>{L("Prompt (Studio UI)", "Prompt (UI Studio)")}</text>
      <Arrow x={210} y1={52} y2={78} />
      <rect x="40" y="78" width="340" height="40" rx="10" {...mine} />
      <text x="210" y="103" textAnchor="middle" {...t}>/api/generate (SSE stream)</text>
      <Arrow x={210} y1={118} y2={142} />
      <rect x="40" y="142" width="340" height="150" rx="12" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="5 4" />
      <text x="52" y="162" {...s}>{L("MY PART: ORCHESTRATION", "BAGIAN SAYA: ORKESTRASI")}</text>
      <rect x="60" y="172" width="300" height="34" rx="8" {...mine} />
      <text x="210" y="194" textAnchor="middle" {...t}>{L("1 Spec agent: game PRD", "1 Agen spec: PRD game")}</text>
      <rect x="60" y="214" width="300" height="34" rx="8" {...mine} />
      <text x="210" y="236" textAnchor="middle" {...t}>2 Asset mapper: Kenney + jsfxr</text>
      <rect x="60" y="256" width="300" height="30" rx="8" {...mine} />
      <text x="210" y="276" textAnchor="middle" {...t}>3 Coder agent: Phaser 4 scene</text>
      <Arrow x={110} y1={292} y2={330} />
      <Arrow x={310} y1={292} y2={330} />
      <rect x="20" y="330" width="180" height="48" rx="10" {...box} />
      <text x="110" y="351" textAnchor="middle" {...t}>Supabase</text>
      <text x="110" y="368" textAnchor="middle" {...s}>game_versions</text>
      <rect x="220" y="330" width="180" height="48" rx="10" {...box} />
      <text x="310" y="351" textAnchor="middle" {...t}>{L("Sandboxed preview", "Pratinjau sandbox")}</text>
      <text x="310" y="368" textAnchor="middle" {...s}>{L("isolated iframe", "iframe terisolasi")}</text>
      <Arrow x={110} y1={378} y2={412} />
      <Arrow x={310} y1={378} y2={412} />
      <rect x="20" y="412" width="180" height="40" rx="10" {...box} />
      <text x="110" y="437" textAnchor="middle" {...t}>/play/[slug]</text>
      <rect x="220" y="412" width="180" height="40" rx="10" {...mine} />
      <text x="310" y="430" textAnchor="middle" {...t}>Debug agent</text>
      <text x="310" y="446" textAnchor="middle" {...s}>{L("runtime error, repair", "error runtime, perbaiki")}</text>
      <rect x="20" y="480" width="380" height="64" rx="10" {...mine} />
      <text x="210" y="504" textAnchor="middle" {...t}>{L("Provider fallback across all agents", "Fallback provider di semua agen")}</text>
      <text x="210" y="526" textAnchor="middle" {...s}>Claude, OpenAI, Gemini, Groq</text>
    </svg>
  );
}

export function ContractsDiagram({ className = "", lang = "en" }: { className?: string; lang?: "en" | "id" }) {
  const L = (en: string, id: string) => (lang === "id" ? id : en);
  return (
    <svg
      viewBox="0 0 420 520"
      className={className}
      role="img"
      aria-label={L("URSSET architecture: the Next.js investor app with Privy login and the operator server call contracts on Robinhood Chain Testnet. PropertyFactory deploys PropertyToken, PrimarySale, RentDistributor and Marketplace; KYCRegistry is checked on every token transfer; MockIDR is the test Rupiah token.", "Arsitektur URSSET: aplikasi investor Next.js dengan login Privy dan server operator memanggil kontrak di Robinhood Chain Testnet. PropertyFactory men-deploy PropertyToken, PrimarySale, RentDistributor, dan Marketplace; KYCRegistry diperiksa di setiap transfer token; MockIDR adalah token Rupiah uji.")}
    >
      <rect x="10" y="8" width="195" height="62" rx="10" {...box} />
      <text x="107" y="32" textAnchor="middle" {...t}>{L("Investor app", "Aplikasi investor")}</text>
      <text x="107" y="52" textAnchor="middle" {...s}>Next.js, Privy login</text>
      <rect x="215" y="8" width="195" height="62" rx="10" {...box} />
      <text x="312" y="32" textAnchor="middle" {...t}>{L("Operator server", "Server operator")}</text>
      <text x="312" y="52" textAnchor="middle" {...s}>{L("API routes, KYC flag, rent", "API route, flag KYC, sewa")}</text>
      <Arrow x={107} y1={70} y2={104} />
      <Arrow x={312} y1={70} y2={104} />
      <rect x="10" y="104" width="400" height="404" rx="14" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="5 4" />
      <text x="24" y="126" {...s}>ROBINHOOD CHAIN TESTNET (46630)</text>
      <rect x="110" y="140" width="200" height="40" rx="10" {...mine} />
      <text x="210" y="165" textAnchor="middle" {...t}>PropertyFactory</text>
      <text x="210" y="198" textAnchor="middle" {...s}>{L("lists a property in one transaction", "mendaftarkan properti dalam satu transaksi")}</text>
      <Arrow x={210} y1={204} y2={226} />
      <rect x="30" y="226" width="170" height="40" rx="10" {...mine} />
      <text x="115" y="251" textAnchor="middle" {...t}>PropertyToken</text>
      <rect x="220" y="226" width="170" height="40" rx="10" {...mine} />
      <text x="305" y="251" textAnchor="middle" {...t}>PrimarySale</text>
      <rect x="30" y="282" width="170" height="40" rx="10" {...mine} />
      <text x="115" y="307" textAnchor="middle" {...t}>RentDistributor</text>
      <rect x="220" y="282" width="170" height="40" rx="10" {...mine} />
      <text x="305" y="307" textAnchor="middle" {...t}>Marketplace</text>
      <text x="210" y="352" textAnchor="middle" {...s}>{L("4 contracts per property + 3 shared = 7 types", "4 kontrak per properti + 3 bersama = 7 jenis")}</text>
      <rect x="30" y="372" width="170" height="64" rx="10" {...mine} />
      <text x="115" y="396" textAnchor="middle" {...t}>KYCRegistry</text>
      <text x="115" y="416" textAnchor="middle" {...s}>{L("checked on every transfer", "diperiksa di setiap transfer")}</text>
      <rect x="220" y="372" width="170" height="64" rx="10" {...box} />
      <text x="305" y="396" textAnchor="middle" {...t}>MockIDR (tIDR)</text>
      <text x="305" y="416" textAnchor="middle" {...s}>{L("test Rupiah, zero decimals", "Rupiah uji, tanpa desimal")}</text>
      <text x="210" y="470" textAnchor="middle" {...s}>{L("Every rent deposit and split is an onchain event", "Setiap setoran dan pembagian sewa adalah event onchain")}</text>
      <text x="210" y="490" textAnchor="middle" {...s}>{L("anyone can check.", "yang bisa diperiksa siapa pun.")}</text>
    </svg>
  );
}

export function GatewayDiagram({ className = "", lang = "en" }: { className?: string; lang?: "en" | "id" }) {
  const L = (en: string, id: string) => (lang === "id" ? id : en);
  return (
    <svg
      viewBox="0 0 420 530"
      className={className}
      role="img"
      aria-label={L("Simpang architecture: OpenAI SDK clients and the Vue 3 operator console call Simpang's /v1 API with tenant auth and token quotas. Agent drivers with pgvector RAG and shadow evaluations feed the router with fallback and circuit breakers, dispatching to Groq, Gemini, OpenRouter, Anthropic and Ollama/vLLM while logging usage_events and shadow_runs in Postgres.", "Arsitektur Simpang: klien OpenAI SDK dan konsol operator Vue 3 memanggil API /v1 Simpang dengan autentikasi tenant dan kuota token. Driver agen dengan RAG pgvector dan evaluasi shadow masuk ke router dengan fallback dan circuit breaker, mengirim ke Groq, Gemini, OpenRouter, Anthropic, dan Ollama/vLLM sambil mencatat usage_events dan shadow_runs di Postgres.")}
    >
      <rect x="10" y="8" width="195" height="58" rx="10" {...box} />
      <text x="107" y="31" textAnchor="middle" {...t}>{L("Product apps", "Aplikasi produk")}</text>
      <text x="107" y="50" textAnchor="middle" {...s}>OpenAI SDK · Bearer sk_...</text>
      <rect x="215" y="8" width="195" height="58" rx="10" {...box} />
      <text x="312" y="31" textAnchor="middle" {...t}>{L("Operator console", "Konsol operator")}</text>
      <text x="312" y="50" textAnchor="middle" {...s}>Vue 3 · OAuth2 + RBAC</text>
      <Arrow x={107} y1={66} y2={98} />
      <Arrow x={312} y1={66} y2={98} />
      <rect x="10" y="98" width="400" height="236" rx="14" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="5 4" />
      <text x="24" y="120" {...s}>{L("SIMPANG CORE (FASTIFY + TYPESCRIPT)", "INTI SIMPANG (FASTIFY + TYPESCRIPT)")}</text>
      <rect x="30" y="132" width="360" height="48" rx="10" {...mine} />
      <text x="210" y="153" textAnchor="middle" {...t}>/v1 API · {L("Auth, Quotas & Validation", "Auth, Kuota & Validasi")}</text>
      <text x="210" y="170" textAnchor="middle" {...s}>{L("SHA-256 tenant keys · monthly token caps", "Kunci tenant SHA-256 · batas token bulanan")}</text>
      <Arrow x={210} y1={180} y2={200} />
      <rect x="30" y="200" width="360" height="52" rx="10" {...mine} />
      <text x="210" y="222" textAnchor="middle" {...t}>{L("Agent drivers · RAG · Shadow evals", "Driver agen · RAG · Evaluasi shadow")}</text>
      <text x="210" y="241" textAnchor="middle" {...s}>{L("stable / canary channels · schema check", "kanal stable / canary · cek skema")}</text>
      <Arrow x={210} y1={252} y2={272} />
      <rect x="30" y="272" width="360" height="48" rx="10" {...mine} />
      <text x="210" y="293" textAnchor="middle" {...t}>{L("Router · Fallback · Circuit breaker", "Router · Fallback · Circuit breaker")}</text>
      <text x="210" y="311" textAnchor="middle" {...s}>simpang/fast · quality · cheap · local</text>
      <Arrow x={115} y1={334} y2={366} />
      <Arrow x={305} y1={334} y2={366} />
      <rect x="10" y="366" width="195" height="72" rx="10" {...box} />
      <text x="107" y="390" textAnchor="middle" {...t}>{L("Cloud & local LLMs", "LLM cloud & lokal")}</text>
      <text x="107" y="409" textAnchor="middle" {...s}>Groq · Gemini · OpenRouter</text>
      <text x="107" y="426" textAnchor="middle" {...s}>Anthropic · Ollama / vLLM</text>
      <rect x="215" y="366" width="195" height="72" rx="10" {...box} />
      <text x="312" y="390" textAnchor="middle" {...t}>Postgres + pgvector</text>
      <text x="312" y="409" textAnchor="middle" {...s}>usage_events · shadow_runs</text>
      <text x="312" y="426" textAnchor="middle" {...s}>{L("HNSW cosine chunks", "Chunk kosinus HNSW")}</text>
      <rect x="10" y="460" width="400" height="54" rx="10" {...box} />
      <text x="210" y="483" textAnchor="middle" {...t}>{L("CI Eval Gate · Helm / Kubernetes", "Gerbang Evaluasi CI · Helm / Kubernetes")}</text>
      <text x="210" y="502" textAnchor="middle" {...s}>{L("Canary promoted only within baseline tolerance", "Canary dipromosikan hanya jika lolos ambang baseline")}</text>
    </svg>
  );
}

export function OpsPilotDiagram({ className = "", lang = "en" }: { className?: string; lang?: "en" | "id" }) {
  const L = (en: string, id: string) => (lang === "id" ? id : en);
  return (
    <svg
      viewBox="0 0 420 530"
      className={className}
      role="img"
      aria-label={L("OpsPilot architecture: the Warung Cepat microservice stack emits metrics, logs and traces to Prometheus, Loki and Jaeger. Alertmanager webhooks trigger the LangGraph agent, which runs deterministic triage and read-only MCP tools with a token/step budget, then proposes actions for human approval before the allowlisted action runner executes them.", "Arsitektur OpsPilot: stack microservis Warung Cepat mengirim metrik, log, dan trace ke Prometheus, Loki, dan Jaeger. Webhook Alertmanager memicu agen LangGraph yang menjalankan triase deterministik dan tool MCP read-only dengan anggaran token/langkah, lalu mengusulkan aksi untuk persetujuan manusia sebelum dijalankan action runner.")}
    >
      <rect x="10" y="8" width="400" height="58" rx="10" {...box} />
      <text x="210" y="31" textAnchor="middle" {...t}>{L("Warung Cepat microservice stack", "Stack microservis Warung Cepat")}</text>
      <text x="210" y="50" textAnchor="middle" {...s}>FastAPI order-api x2 · Redis worker · Postgres · Toxiproxy</text>
      <Arrow x={107} y1={66} y2={98} />
      <Arrow x={312} y1={66} y2={98} />
      <rect x="10" y="98" width="195" height="62" rx="10" {...box} />
      <text x="107" y="122" textAnchor="middle" {...t}>{L("Observability", "Observabilitas")}</text>
      <text x="107" y="142" textAnchor="middle" {...s}>Prometheus · Loki · Jaeger</text>
      <rect x="215" y="98" width="195" height="62" rx="10" {...box} />
      <text x="312" y="122" textAnchor="middle" {...t}>Alertmanager</text>
      <text x="312" y="142" textAnchor="middle" {...s}>{L("Fires webhook on incident", "Kirim webhook saat insiden")}</text>
      <Arrow x={210} y1={160} y2={194} />
      <rect x="10" y="194" width="400" height="168" rx="14" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="5 4" />
      <text x="24" y="216" {...s}>{L("LANGGRAPH INVESTIGATION AGENT", "AGEN INVESTIGASI LANGGRAPH")}</text>
      <rect x="30" y="228" width="360" height="52" rx="10" {...mine} />
      <text x="210" y="250" textAnchor="middle" {...t}>{L("Triage -> Plan -> MCP Read-Only Tools", "Triase -> Rencana -> Tool MCP Read-Only")}</text>
      <text x="210" y="269" textAnchor="middle" {...s}>{L("Token & step budget · runbook-scoped tools", "Anggaran token & langkah · tool sesuai runbook")}</text>
      <Arrow x={210} y1={280} y2={298} />
      <rect x="30" y="298" width="360" height="50" rx="10" {...mine} />
      <text x="210" y="319" textAnchor="middle" {...t}>{L("Root cause + cited evidence", "Akar masalah + bukti tercantum")}</text>
      <text x="210" y="337" textAnchor="middle" {...s}>Groq → Gemini → OpenRouter {L("fallback", "fallback")}</text>
      <Arrow x={115} y1={362} y2={394} />
      <Arrow x={305} y1={362} y2={394} />
      <rect x="10" y="394" width="195" height="58" rx="10" {...box} />
      <text x="107" y="418" textAnchor="middle" {...t}>{L("Human approval UI", "UI persetujuan manusia")}</text>
      <text x="107" y="437" textAnchor="middle" {...s}>{L("Approve / reject + audit trail", "Setujui / tolak + jejak audit")}</text>
      <rect x="215" y="394" width="195" height="58" rx="10" {...box} />
      <text x="312" y="418" textAnchor="middle" {...t}>Action runner</text>
      <text x="312" y="437" textAnchor="middle" {...s}>{L("Allowlisted remediation only", "Hanya remediasi dalam allowlist")}</text>
      <rect x="10" y="470" width="400" height="46" rx="10" {...box} />
      <text x="210" y="498" textAnchor="middle" {...s}>{L("Evaluated on 14 chaos cases × 5 variants (210 runs)", "Dievaluasi pada 14 kasus chaos × 5 varian (210 run)")}</text>
    </svg>
  );
}
