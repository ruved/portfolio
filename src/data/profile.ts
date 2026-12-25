export interface ExternalLinks {
  linkedin: string;
  email: string;
  website: string;
  /** Optional portrait image in /public (e.g. "/avatar.jpg"). Falls back to clean monogram if absent. */
  avatarImage: string | null;
  /** Populate these optional URLs when ready; null hides/disables dead links cleanly */
  github: string | null;
  aegisflowRepo: string | null;
  leetcode: string | null;
  codechef: string | null;
  /** Optional static PDF path in /public (e.g. "/Ruved_Aalam_Resume.pdf") */
  resumePdf: string | null;
}

export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  context: string;
  delta: string;
}

export interface ArchitectureNode {
  id: string;
  step: string;
  title: string;
  layer: string;
  summary: string;
  engineeringDetails: string[];
  stack: string[];
  metricBadge: string;
}

export interface SystemCaseStudy {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  org: string;
  period: string;
  domainTag: string;
  problemStatement: string;
  outcomeHeadline: string;
  repoUrl?: string | null;
  nodes: ArchitectureNode[];
  tradeoffs: {
    decision: string;
    rationale: string;
  }[];
  walkthroughTrace: {
    stage: string;
    inputOrTrigger: string;
    mechanism: string;
    guarantee: string;
  }[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  scope: string;
  highlights: string[];
  coreTech: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  tagline: string;
  items: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  score: string;
  year: string;
}

export interface ProfileConfig {
  name: string;
  headline: string;
  currentRoleBadge: string;
  experienceYearsBadge: string;
  targetRoles: string;
  summary: string;
  locationLabel: string;
  links: ExternalLinks;
}

export const PROFILE: ProfileConfig = {
  name: 'Ruved Aalam',
  headline: 'Senior Backend & Applied AI Engineer',
  currentRoleBadge: 'SENIOR SOFTWARE ENGINEER IC3 · ORACLE',
  experienceYearsBadge: '5 YRS DISTRIBUTED JAVA + AGENTIC AI',
  targetRoles: 'Targeting Lead / Senior Backend & Applied AI / LLM Platform Roles',
  summary:
    'Senior engineer with 5 years in distributed Java (Kafka, Elasticsearch, Oracle DB) and production agentic AI (stateful workflows, hybrid RAG, schema-validated tool calling) for enterprise payroll and financial streaming.',
  locationLabel: 'India · Open to Tier-1 Global & Remote / Relocation Roles',
  links: {
    linkedin: 'https://www.linkedin.com/in/ruvedaalamcse',
    email: 'ruvedalam7776@gmail.com',
    website: 'https://portfolioruved.netlify.app',
    avatarImage: '/ruved-portrait-v2.jpg',
    github: 'https://github.com/ruved',
    aegisflowRepo: 'https://github.com/ruved/AegisFlow',
    leetcode: null,
    codechef: null,
    resumePdf: null,
  },
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'kafka-scale',
    value: '5M+',
    label: 'Daily Kafka Events',
    context: 'Barclays financial streaming microservices',
    delta: 'acks=all + Outbox + DLQ',
  },
  {
    id: 'api-p95',
    value: '580 → 405 ms',
    label: 'Payroll REST p95 Latency',
    context: 'Oracle JVM thread-pool & I/O batching',
    delta: '~30% latency reduction',
  },
  {
    id: 'batch-sql',
    value: '14 → 8.4 s',
    label: 'Batch Query Runtime',
    context: 'Oracle DB plan tuning, composite index, cache-aside',
    delta: '~40% faster execution',
  },
  {
    id: 'local-lora',
    value: '0 / 175',
    label: 'Red-Team Policy Bypasses',
    context: 'AegisFlow · 163/163 tests · 0.20 ms warm RAG',
    delta: 'Model proposes; executor enforces',
  },
];

export const SYSTEM_CASE_STUDIES: SystemCaseStudy[] = [
  {
    id: 'aegisflow',
    code: 'SYS-01',
    title: 'AegisFlow',
    subtitle: 'Local-First SRE Agent & AI Orchestration Platform',
    org: 'Open Source · github.com/ruved/AegisFlow',
    period: '2026',
    domainTag: 'Applied AI · LLM Platform',
    problemStatement:
      'Production agentic pipelines fail when probabilistic LLM outputs hold direct execution power, drop mid-run state on crashes, or burn latency on cold vector lookups.',
    outcomeHeadline:
      '9-node LangGraph SRE orchestrator with AsyncSqliteSaver checkpoints, 0.20 ms cached Hybrid RRF retrieval, 163/163 passing tests, and 0/175 red-team policy bypasses.',
    repoUrl: 'https://github.com/ruved/AegisFlow',
    nodes: [
      {
        id: 'aegis-lora',
        step: '01',
        title: 'LoRA Fine-Tuned Local Inference',
        layer: 'Model & Serving Layer',
        summary:
          'Fine-tuned Qwen2.5-3B using PyTorch LoRA specifically for structured JSON tool-calling, quantized to GGUF and served locally via Ollama.',
        engineeringDetails: [
          'Trained LoRA adapters to emit deterministic JSON schemas rather than free-form prose during tool selection.',
          'Quantized weights to GGUF for local Ollama serving with zero recurring third-party LLM API cost.',
        ],
        stack: ['Python', 'PyTorch', 'LoRA', 'GGUF', 'Ollama'],
        metricBadge: '$0 external API cost',
      },
      {
        id: 'aegis-graph',
        step: '02',
        title: 'Stateful Multi-Agent Orchestrator',
        layer: 'Control Plane',
        summary:
          'Built a stateful LangGraph + FastAPI execution engine with durable SQLite checkpoints, bounded retries, token budgets, and policy-gated tool invocation.',
        engineeringDetails: [
          'SQLite checkpoint persistence allows deterministic resume and inspection across multi-step agent runs.',
          'Hard token budgets and bounded retry loops prevent runaway agent recursion and latency spikes.',
          'Policy gates validate arguments and execution permissions before any side-effecting tool runs.',
        ],
        stack: ['LangGraph', 'FastAPI', 'SQLite Checkpoints'],
        metricBadge: 'Bounded tokens & retries',
      },
      {
        id: 'aegis-rag',
        step: '03',
        title: 'Parent-Child Hybrid RAG Pipeline',
        layer: 'Retrieval & Context Layer',
        summary:
          'Combines dense semantic search (ChromaDB) and sparse lexical search (SQLite FTS5 BM25), fused via Reciprocal Rank Fusion (RRF).',
        engineeringDetails: [
          'Parent-child chunk hierarchy matches precise child snippets while returning sufficient surrounding parent context.',
          'Versioned retrieval caching avoids redundant embedding/search work across unchanged corpus snapshots.',
          'Sentence-level context pruning strips irrelevant tokens before model prompt assembly.',
        ],
        stack: ['ChromaDB', 'SQLite FTS5 BM25', 'RRF Fusion'],
        metricBadge: 'Dense + BM25 RRF',
      },
    ],
    tradeoffs: [
      {
        decision: 'LoRA-tuned Qwen2.5-3B (GGUF) vs. Frontier Cloud APIs',
        rationale:
          'Eliminates per-token external API cost and keeps sensitive payloads local while specializing small-model capacity on structured JSON tool-calling.',
      },
      {
        decision: 'Hybrid ChromaDB + SQLite FTS5 (RRF) vs. Dense-Only Vector Search',
        rationale:
          'Dense embeddings miss exact identifiers, error codes, and symbols; fusing BM25 with RRF improves recall without training a custom reranker.',
      },
      {
        decision: 'SQLite Checkpoints + Token Budgets vs. Stateless Prompt Chains',
        rationale:
          'Enables inspectable multi-step recovery and strict cost/latency guardrails inside a lightweight single-node persistence footprint.',
      },
    ],
    walkthroughTrace: [
      {
        stage: '1. Query & Cache Check',
        inputOrTrigger: 'User task enters FastAPI endpoint',
        mechanism: 'Checks versioned retrieval cache against active corpus index version',
        guarantee: 'Zero stale retrieval across document updates',
      },
      {
        stage: '2. Hybrid Retrieval + Pruning',
        inputOrTrigger: 'Cache miss triggers dual retrieval',
        mechanism: 'ChromaDB + SQLite FTS5 BM25 -> RRF rank fusion -> parent resolution -> sentence pruning',
        guarantee: 'High signal-to-noise context within token budget',
      },
      {
        stage: '3. Checkpoint & Policy-Gated Tool Call',
        inputOrTrigger: 'LangGraph step invokes local Qwen2.5-3B (Ollama)',
        mechanism: 'Structured JSON tool call checked against policy rules & retry budget, persisted to SQLite',
        guarantee: 'Deterministic state recovery and safe tool boundaries',
      },
    ],
  },
  {
    id: 'oracle-payroll',
    code: 'SYS-02',
    title: 'Enterprise Agentic Payroll & Reporting',
    subtitle: 'RBAC Tool-Calling Backend & High-Throughput Oracle JVM Services',
    org: 'Oracle · Senior Software Engineer IC3',
    period: 'Nov 2024 – Present',
    domainTag: 'Enterprise Java · Agentic AI',
    problemStatement:
      'Enterprise payroll operations require strict per-user authorization, localized analytical accuracy, and sub-second REST APIs alongside heavy batch reporting workloads.',
    outcomeHeadline:
      'Delivered end-to-end agentic payroll analytics with RBAC schema-validated Java tools while cutting REST p95 by ~30% and batch queries by ~40%.',
    nodes: [
      {
        id: 'oracle-agent-ui',
        step: '01',
        title: 'End-to-End Agentic Payroll App',
        layer: 'Workflow & Experience Layer',
        summary:
          'Built agent workflows, Java APIs, and UI integration converting natural-language questions into real-time payroll analytics and complex query resolution.',
        engineeringDetails: [
          'Bridges Payroll-to-Payslip and Analytical Reporting localization workflows with conversational analytics.',
          'Turns multi-step manual payroll investigations into guided, auditable natural-language workflows.',
        ],
        stack: ['Agent Workflows', 'Java APIs', 'UI Integration'],
        metricBadge: 'NL -> Real-time analytics',
      },
      {
        id: 'oracle-rbac-tools',
        step: '02',
        title: 'Schema-Validated RBAC Tool Gateway',
        layer: 'Java Security & Execution Layer',
        summary:
          'Exposed core payroll operations to agents as strongly typed, schema-validated tools enforcing role-based access control on every request.',
        engineeringDetails: [
          'Automates manual payroll run tasks strictly within the authenticated user’s enterprise permissions.',
          'Rejects malformed or out-of-scope agent tool invocations at schema validation before touching Oracle DB.',
        ],
        stack: ['Java 17/21', 'Spring Security', 'Schema Validation', 'RBAC'],
        metricBadge: 'Zero privilege escalation',
      },
      {
        id: 'oracle-perf',
        step: '03',
        title: 'JVM & Oracle DB Latency Engineering',
        layer: 'Runtime & Storage Optimization',
        summary:
          'Profiled API and SQL bottlenecks to cut payroll REST p95 from 580 ms to 405 ms (~30%) and batch queries from 14 s to 8.4 s (~40%).',
        engineeringDetails: [
          'REST p95 optimization: JVM thread-pool sizing and I/O batching reduced tail wait and round-trip overhead.',
          'Batch SQL optimization: Execution-plan analysis, composite indexing, and cache-aside eliminated redundant scans.',
        ],
        stack: ['JVM Tuning', 'Oracle DB', 'Composite Indexing', 'Cache-Aside'],
        metricBadge: '-30% p95 · -40% batch',
      },
    ],
    tradeoffs: [
      {
        decision: 'Schema-Validated Java Tool Contracts vs. Raw SQL Generation',
        rationale:
          'Prevents arbitrary query generation and enforces enterprise RBAC and payroll domain invariants deterministically in Java.',
      },
      {
        decision: 'Composite Indexes + Cache-Aside vs. Read Replica Over-Provisioning',
        rationale:
          'Fixed root-cause execution plans and hot-key lookups directly, cutting batch time from 14 s to 8.4 s without infrastructure sprawl.',
      },
    ],
    walkthroughTrace: [
      {
        stage: '1. NL Query & Intent Parsing',
        inputOrTrigger: 'Payroll analyst asks localized reporting question',
        mechanism: 'Agent workflow resolves intent and selects candidate schema-validated payroll tool',
        guarantee: 'Strict argument typing before backend dispatch',
      },
      {
        stage: '2. RBAC & Localization Enforcement',
        inputOrTrigger: 'Java backend receives tool invocation',
        mechanism: 'Validates caller roles/localization scope via Spring Security before executing operation',
        guarantee: 'Automation stays strictly inside user permissions',
      },
      {
        stage: '3. Batched Execution & Cache-Aside',
        inputOrTrigger: 'Read/compute against Oracle DB',
        mechanism: 'Tuned thread pools, I/O batching, composite indexes, and cache-aside fulfill payload',
        guarantee: '405 ms REST p95 and 8.4 s batch SLA',
      },
    ],
  },
  {
    id: 'barclays-streaming',
    code: 'SYS-03',
    title: 'Fault-Tolerant Financial Event Streaming',
    subtitle: '5M+ Daily Kafka Events, Transactional Outbox & Regional Compliance Search',
    org: 'Barclays · Full Stack Java Developer',
    period: 'Jun 2022 – Nov 2024',
    domainTag: 'Distributed Streaming · Search',
    problemStatement:
      'High-volume financial email and compliance pipelines must process millions of daily events without dual-write inconsistencies, message loss, or downstream saturation.',
    outcomeHeadline:
      'Architected greenfield Spring Boot + Kafka microservices handling 5M+ daily events with transactional outbox durability, DLQ replay, and Elasticsearch alert search.',
    nodes: [
      {
        id: 'barclays-kafka',
        step: '01',
        title: 'Backpressure-Controlled Kafka Ingestion',
        layer: 'Event Streaming Spine',
        summary:
          'Built greenfield event-driven Spring Boot microservices on Apache Kafka sustaining 5M+ daily email events with consumer backpressure controls.',
        engineeringDetails: [
          'Consumer backpressure protects downstream services during burst traffic without dropping accepted messages.',
          'Clean microservice boundaries separate ingestion, enrichment, and compliance dispatch.',
        ],
        stack: ['Java', 'Spring Boot', 'Apache Kafka', 'REST APIs'],
        metricBadge: '5M+ events / day',
      },
      {
        id: 'barclays-outbox',
        step: '02',
        title: 'Outbox, Idempotency & DLQ Replay',
        layer: 'Consistency & Recovery Layer',
        summary:
          'Eliminated DB/broker dual-write drift with transactional outbox, idempotent producers (acks=all), and automated Dead Letter Queue replay.',
        engineeringDetails: [
          'Database state and outbound event records commit atomically inside the same transaction.',
          'Idempotent Kafka producers with acks=all prevent duplicate or unacknowledged writes on broker retries.',
          'Automated DLQ replay recovers transient-failure payloads without manual intervention.',
        ],
        stack: ['Transactional Outbox', 'Kafka acks=all', 'Automated DLQ Replay'],
        metricBadge: 'Zero dual-write drift',
      },
      {
        id: 'barclays-es',
        step: '03',
        title: 'Regional Compliance Alert Search',
        layer: 'Search & Detection Layer',
        summary:
          'Designed Elasticsearch index mappings and shard layouts paired with multithreaded pipelines powering regional compliance alert dashboards.',
        engineeringDetails: [
          'Shard topology and field mappings tuned for regional filter queries and automated alert detection.',
          'Multithreaded indexing pipelines sustain throughput under high ingestion bursts.',
        ],
        stack: ['Elasticsearch', 'Shard Architecture', 'Multithreading'],
        metricBadge: 'Regional alert SLAs',
      },
    ],
    tradeoffs: [
      {
        decision: 'Transactional Outbox vs. Dual-Write (DB Commit + Direct Kafka Send)',
        rationale:
          'Guarantees database and Kafka state never diverge on partial failures or pod restarts.',
      },
      {
        decision: 'Idempotent Producers (acks=all) + Automated DLQ Replay vs. At-Most-Once',
        rationale:
          'Financial compliance pipelines prioritize durability and deterministic recovery over fire-and-forget latency.',
      },
    ],
    walkthroughTrace: [
      {
        stage: '1. Atomic State + Outbox Commit',
        inputOrTrigger: 'Financial email event processed by Spring Boot service',
        mechanism: 'Writes domain state + outbox row in one ACID transaction',
        guarantee: 'No orphaned DB rows or phantom Kafka events',
      },
      {
        stage: '2. Idempotent Publish & Backpressure',
        inputOrTrigger: 'Outbox relay publishes to Kafka',
        mechanism: 'Idempotent producer (acks=all) + consumer backpressure pacing',
        guarantee: '5M+ daily events without downstream overload',
      },
      {
        stage: '3. Multithreaded ES Indexing & DLQ Safety Net',
        inputOrTrigger: 'Regional compliance alert evaluation',
        mechanism: 'Indexed into shard-tuned Elasticsearch; transient failures routed & replayed via DLQ',
        guarantee: 'Consistent regional dashboard search & automated recovery',
      },
    ],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'oracle',
    role: 'Senior Software Engineer IC3',
    company: 'Oracle',
    period: 'Nov 2024 – Present',
    current: true,
    scope: 'Enterprise Payroll Localization · Distributed Java APIs · Agentic AI Systems',
    highlights: [
      'Led design and delivery of Payroll-to-Payslip and Analytical Reporting across payroll localization teams.',
      'Built an end-to-end agentic application (agent workflows, Java APIs, UI integration) turning natural-language questions into real-time payroll analytics and complex query resolution.',
      'Developed the Java backend exposing payroll operations to agents as schema-validated tools, enforcing role-based access control and automating manual payroll run tasks within user permissions.',
      'Cut payroll REST API p95 latency from 580 ms to 405 ms (~30%) via JVM thread-pool tuning and I/O batching.',
      'Cut batch query time from 14 s to 8.4 s (~40%) via execution-plan tuning, composite indexing, and cache-aside.',
    ],
    coreTech: ['Java 17/21', 'Spring Boot', 'Oracle DB', 'Agentic Workflows', 'RBAC Tool Calling', 'JVM Tuning'],
  },
  {
    id: 'barclays',
    role: 'Full Stack Java Developer',
    company: 'Barclays',
    period: 'Jun 2022 – Nov 2024',
    scope: 'Event-Driven Financial Streaming · Search Infrastructure · Reliability Engineering',
    highlights: [
      'Built event-driven Spring Boot microservices and REST APIs from scratch on Apache Kafka, processing 5M+ daily email events with consumer backpressure controls.',
      'Designed Elasticsearch mappings and shard layout with multithreaded pipelines powering regional compliance alert search and automated alert detection.',
      'Engineered fault-tolerant financial streaming pipelines using idempotent Kafka producers (acks=all), transactional outbox for consistent DB/event writes, and automated DLQ replay.',
    ],
    coreTech: ['Java', 'Spring Boot', 'Apache Kafka', 'Elasticsearch', 'Transactional Outbox', 'Microservices'],
  },
  {
    id: 'maq',
    role: 'Software Engineer',
    company: 'MAQ Software',
    period: 'Aug 2021 – Jun 2022',
    scope: 'Distributed Data Engineering · Multi-Terabyte ETL',
    highlights: [
      'Built Azure Databricks and Apache Spark ETL workflows processing multi-terabyte enterprise datasets.',
      'Optimized Spark transformations and execution stages, cutting pipeline runtimes by 10%.',
    ],
    coreTech: ['Azure Databricks', 'Apache Spark', 'PySpark', 'SQL', 'Big Data ETL'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages & Runtimes',
    tagline: 'Production systems & performance-critical code',
    items: ['Java 17 / 21', 'Python', 'SQL', 'C++'],
  },
  {
    id: 'backend',
    category: 'Backend & Distributed Systems',
    tagline: 'Low-latency APIs, streaming & HLD/LLD',
    items: [
      'Spring Boot',
      'Spring Security',
      'Hibernate / JPA',
      'Microservices',
      'REST APIs',
      'Apache Kafka',
      'Distributed Systems',
      'System Design (HLD, LLD)',
      'Redis Caching',
      'JVM Tuning',
    ],
  },
  {
    id: 'data-cloud',
    category: 'Data, Search & Cloud Infrastructure',
    tagline: 'Storage engines, ETL & container platforms',
    items: [
      'Oracle DB',
      'Elasticsearch (NoSQL)',
      'Spark / PySpark',
      'Azure Databricks',
      'OCI',
      'AWS (S3)',
      'Docker',
      'Kubernetes',
      'CI/CD (Jenkins)',
    ],
  },
  {
    id: 'ai-agentic',
    category: 'AI & Agentic Systems',
    tagline: 'Stateful orchestration, hybrid retrieval & local fine-tuning',
    items: [
      'Generative AI',
      'Agentic Workflows',
      'Tool / Function Calling',
      'Prompt Engineering',
      'Embeddings',
      'Hybrid RAG',
      'LangGraph',
      'LangChain',
      'LoRA Fine-Tuning (PyTorch)',
      'Ollama (GGUF)',
      'ChromaDB',
      'FastAPI',
    ],
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    code: 'P-01',
    title: 'Correctness Before Throughput',
    detail:
      'In financial and payroll domains, speed without invariants fails audits. Use transactional outbox, idempotent acks=all producers, and schema-validated RBAC boundaries before tuning throughput.',
  },
  {
    code: 'P-02',
    title: 'Measure Bottlenecks, Then Tune',
    detail:
      'Avoid premature rewrites. Execution plans, composite indexes, JVM thread-pool profiling, and I/O batching delivered ~30% REST p95 and ~40% batch SQL gains directly in production.',
  },
  {
    code: 'P-03',
    title: 'Bounded, Cost-Aware Agentic AI',
    detail:
      'Production agents require deterministic checkpoints, strict token/retry budgets, policy gates, and right-sized local LoRA models (Qwen2.5-3B GGUF) paired with hybrid retrieval.',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    institution: 'Jadavpur University',
    degree: 'Bachelor of Engineering in Information Technology',
    score: '8.8 / 10',
    year: '2021',
  },
  {
    institution: 'Jamia Millia Islamia',
    degree: 'Diploma in Computer Science and Engineering',
    score: '85 / 100',
    year: '2018',
  },
];
