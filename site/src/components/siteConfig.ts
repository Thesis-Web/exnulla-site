// site/src/components/siteConfig.ts

export type LinkItem = { label: string; href: string; note?: string };

export type ProjectCard = {
  title: string;
  outcome: string;
  href: string; // should point to /projects/<slug> for detail pages
  tags: string[];
  repo?: string;
};

export type ProjectDetail = {
  slug: string;
  title: string;
  kicker?: string;
  outcome: string;
  tags: string[];
  repo?: string;
  links?: LinkItem[];
  sections: Array<{ heading: string; body: string[] }>;
};

export type LabTile = {
  name: string;
  blurb: string;
  tier: 1 | 2 | 3;
  tags: string[];
  href: string;
  source?: string;
  repo?: string;
  demoPath?: string;
  docsPath?: string;
};

export const LINKS = {
  // Primary: Kick then Twitch
  kick: 'https://kick.com/ExNulla',
  twitch: 'https://twitch.tv/ExNulla',

  youtube: 'https://www.youtube.com/@ExNulla',
  linkedin: 'https://www.linkedin.com/in/exnulla',
  github: 'https://github.com/Thesis-Web',

  x: 'https://x.com/ExNulla',
  instagram: 'https://instagram.com/ExNulla',
  facebook: 'https://www.facebook.com/profile.php?id=61587594670492',
  tiktok: 'https://www.tiktok.com/@exnulla2',

  // Secondary only (LinkedIn is primary contact funnel)
  email: 'mailto:exnulla.huson@gmail.com',
} as const;

// Support ExNulla (the Invest page): the address of Stripe's own payment page, where a person types an amount.
// Empty = the Support panel and its button are not on the page at all. Only a LIVE Stripe link goes here, never a
// test one; PUBLIC_SUPPORT_LINK is for looking at the page on a builder's own machine.
const SUPPORT_LIVE = 'https://buy.stripe.com/cNiaEX2O4ggqb2geOW3gk00';
export const SUPPORT_LINK: string = import.meta.env.PUBLIC_SUPPORT_LINK || SUPPORT_LIVE;

export const FEATURED = {
  project: <ProjectCard>{
    title: 'ExNulla Site: Digital CV + Interactive Lab',
    outcome:
      'Static-first credibility + embedded proof-of-work demos, deployed behind Nginx with atomic releases.',
    href: '/projects/exnulla-site',
    tags: ['astro', 'nginx', 'static-first', 'atomic-releases'],
    repo: 'https://github.com/Thesis-Web/exnulla-site',
  },

  // NOTE: Keep this around as a “shape” example, but we do not surface it in LAB_TILES.
  demo: <LabTile>{
    name: 'Lab Tile Template (not shown)',
    blurb: 'Reference object for LabTile shape; not used directly.',
    tier: 1,
    tags: ['template'],
    href: '/lab',
    source: 'repo: exnulla-site (site/src)',
  },
} as const;

export const PROJECT_CARDS: ProjectCard[] = [
  {
    title: 'Space Server: 50 kW orbital compute trade study',
    outcome:
      'Constraints-first architecture work on orbital AI infrastructure: power budget, GPU packing, radiator physics, launch packaging, and the discipline to separate speculation from locked assumptions.',
    href: '/projects/space-server',
    tags: ['thermal', 'systems', 'architecture', 'compute'],
    repo: 'https://github.com/Thesis-Web/space-server-heat-dissipation',
  },
  {
    title: 'Neuron: experimental symbolic computing',
    outcome:
      'A native computing engine exploring definitions, relationships, and inspectable execution. Watch the product film and read the research summary.',
    href: '/lab/neuron',
    tags: ['c', 'systems-architecture', 'visualization', 'research'],
  },
  {
    title: 'Cortex: persistent context for AI work',
    outcome:
      'An experimental memory system carrying project scope, time, evidence, and focused handoffs across LLM sessions. Watch the product film and read the research summary.',
    href: '/lab/cortex',
    tags: ['context-architecture', 'provenance', 'research'],
  },
  {
    title: 'Arch Spec Stack: every build decision, traced to your words',
    outcome:
      'Four files (prose, outline, blueprint, engineering spec) where every line pins back to the words it came from, so an AI builder’s drift and invented rules show up before the build does. Beta by request.',
    href: '/projects/arch-spec-stack',
    tags: ['spec-driven', 'provenance', 'ai-builders', 'beta'],
  },
  {
    title: 'Pulse: live market signal intelligence',
    outcome: 'The demo is being built.',
    href: '/lab/pulse',
    tags: ['being-built'],
  },
  {
    title: 'ExNulla Site: static-first proof-of-work portfolio',
    outcome:
      'Astro + Nginx portfolio system with atomic releases, isolated demo artifacts, provenance-aware builds, and operational guardrails designed to survive real updates.',
    href: '/projects/exnulla-site',
    tags: ['astro', 'nginx', 'atomic-releases', 'cicd'],
    repo: 'https://github.com/Thesis-Web/exnulla-site',
  },
  {
    title: 'Stream Ops: deterministic live production stack',
    outcome:
      'OBS, Multi-RTMP, Streamer.bot, browser overlays, generated media, and operator runbooks turned into a repeatable production system instead of a pile of fragile settings.',
    href: '/projects/stream-ops',
    tags: ['obs', 'automation', 'ops', 'runbooks'],
    repo: 'https://github.com/Thesis-Web/exnulla-stream-ops',
  },
  {
    title: 'Nexus: policy-aware action router + authority governance layer',
    outcome:
      'A private-runtime authorization gateway for AI agents: identity and vault-backed credential handling, a governed lexicon/compile layer, an MCP adapter, and a 10-scenario policy test suite covering approval workflows, delegation limits, replay-attack detection, and default-deny access control.',
    href: '/projects/nexus',
    tags: ['policy-engine', 'iam', 'rbac', 'mcp', 'agent-governance'],
    repo: 'https://github.com/Thesis-Web/nexus',
  },
];

// The CV keeps its own six cards, whatever order the case studies page uses.
export const CV_CARDS: ProjectCard[] = [
  '/lab/cortex',
  '/lab/neuron',
  '/projects/exnulla-site',
  '/projects/stream-ops',
  '/projects/space-server',
  '/projects/nexus',
].map((href) => PROJECT_CARDS.find((p) => p.href === href)!);

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    slug: 'arch-spec-stack',
    title: 'Arch Spec Stack',
    kicker: 'Specification Engineering',
    outcome:
      'A spec-stack editor for work handed to AI builders: four files, from the owner’s prose down to the engineering spec, where every line pins to the words that justify it, so a drifted or invented decision can be traced and challenged. In beta by request.',
    tags: ['spec-driven', 'provenance', 'ai-builders', 'access-control', 'node', 'beta'],
    links: [
      { label: 'Arch product page', href: '/lab/arch' },
      { label: 'Arch at exnulla.com', href: 'https://exnulla.com/' },
      { label: 'Learn', href: 'https://exnulla.com/#learn' },
    ],
    sections: [
      {
        heading: 'Problem',
        body: [
          'Ask an AI builder to fix a failing build and it may change the test instead, add an exception nobody gave, and report that the exception was in the spec. Those are three different failures: drift changes the goal, invention adds a rule, and a hallucination makes that rule sound like something you agreed to.',
          'A green test does not settle it. The question that settles it is: which words gave the builder permission?',
        ],
      },
      {
        heading: 'Method: four files and pins',
        body: [
          'A stack is four files, written in order: the owner’s Prose, an Outline of requirements, a Blueprint of how it will work, and an Engineering Spec of precise steps and checks.',
          'Each line below the Prose carries pins: links to the lines above it that justify it. A pin connects an instruction to the passage that supports it, so a reviewer can start at the check the builder was given and follow it back to the person who asked for the work.',
          'The editor can flag a missing pin or a change to the words a pin points to. A person decides whether those words actually support the decision; a pin to an unrelated sentence is still a bad specification.',
        ],
      },
      {
        heading: 'Worked example: Hello World!',
        body: [
          'Every new account starts with a copy of one demo stack, Malbolge Test. The job is small and exact: one program, written in Malbolge, that prints Hello World! as twelve bytes, with no newline and no other byte. The whole stack is thirty lines: eight of Prose, eight of Outline, six of Blueprint and eight of Spec.',
          'A build that emits a thirteenth byte, and a builder that then trims the output before comparing it, leave a passing test and a wrong build.',
          'One path through that stack, in reviewer order: Spec line E3.1 (the output must be those twelve bytes; do not trim, add a newline or read as lines) pins to Blueprint line B1.4 (how the run is made, with the output captured as bytes), which pins to Outline line R1.2 (exactly the twelve bytes of Hello World!), which pins to Prose line L2, the owner’s own sentence.',
          'Followed upward, the answer to “who said the extra character was okay?” is nobody. The decision is to keep the test and fix the output.',
          'The failure is staged to show the method. It is not a measured result or an account of any model’s behaviour.',
        ],
      },
      {
        heading: 'From the spec to the work',
        body: [
          'A builder pins the work back to the spec: these lines of this file, at this commit, are what satisfies that spec line. The pin is a record of the builder’s claim, for the judge to check.',
          'When that file changes later, the pin shows as changed and the line’s verdict goes stale, so the line is judged again.',
          'Arch holds a repository as pointers: each file’s path, its commit and the id git gives its content. It keeps no copy of the files. A file is opened where it lives, when someone asks for it.',
        ],
      },
      {
        heading: 'Architecture',
        body: [
          'The editor runs as a web app: one Node process with no packages to install, behind an ordinary HTTPS web server.',
          'The server holds each stack, checks the login on every request, and enforces the level there. A builder login is never sent an expected output and cannot write outside the files it was given. Taking a login’s access away works on its next request.',
          'Levels are a table kept per stack: owner, arch, judge, audit and builder by default. The owner can change a level or add one. Nothing is blocked, but each consequence is spelled out before the change is saved, and the change is a revision that can be restored.',
          'People and LLM seats each get their own login. The settings that define the levels are refused to any login marked as an LLM or agent.',
          'Each level works by a handler: a plain text that says how to reach the stack, what to read, what to write and what never to do. A handler is words. What a login may do is its level, and the server enforces that whatever a handler says.',
        ],
      },
      {
        heading: 'Judging the build',
        body: [
          'Every spec line has a verdict: pass, progress, fail, or refused. The server stamps who gave it, at which level, against which revision, and when.',
          'If the line, its pins or its expected output change after a verdict, the verdict shows stale and the line is judged again.',
          'Provenance entries record what was tried and why. They are only ever added and are numbered on their line. The judge and the auditor write them but are never sent them, so the record cannot become a channel between the two.',
          'Any line can carry rulings (what was decided there, and why) and friction reports (what slowed or stopped the build there), written by the architect or the owner. Each has a status, and a current ruling binds the builder like the line itself.',
          'The owner can ratify a section. Its lines are then locked until the owner unratifies them.',
        ],
      },
      {
        heading: 'Limits',
        body: [
          'Arch does not promise identical output from every model, guaranteed detection of drift, or automatic repair. It supports a method: guided writing, precise pins, and review against the original intent.',
          'Whether a pinned stack reduces rework is still to be shown. The proposed evaluation: give independent builders the same job with and without a pinned stack, and count how often they need clarification, how often they change the acceptance test, and how often the first build meets the original requirement.',
        ],
      },
      {
        heading: 'Status',
        body: [
          'ExNulla uses Arch for its own work.',
          'Arch stands alone, and two other tools plug into it: Keel, which runs a team of agents from a stack, and Helm, the command center over both. Both are in live beta.',
          'Access is a beta by request, granted individually. No price or date is announced.',
        ],
      },
    ],
  },
  {
    slug: 'nexus',
    title: 'Nexus',
    kicker: 'Policy-aware action router + authority governance layer for AI agents',
    outcome:
      'A private-runtime authorization gateway that sits between AI agents and the actions they want to take: identity and vault-backed credentials, a governed lexicon/compile layer, an MCP adapter, and a 10-scenario policy test suite covering approval workflows, delegation limits, replay-attack detection, and default-deny access control.',
    tags: ['policy-engine', 'iam', 'rbac', 'mcp', 'agent-governance', 'typescript'],
    repo: 'https://github.com/Thesis-Web/nexus',
    links: [{ label: 'Repo', href: 'https://github.com/Thesis-Web/nexus' }],
    sections: [
      {
        heading: 'Problem',
        body: [
          'Once an AI agent can take real actions instead of only generating text, the actual engineering problem stops being "can the model do this" and becomes "who is allowed to authorize this, under what identity, and what happens when that authorization is replayed, forged, or exceeded."',
          'Most agent stacks answer this with an API key and a prompt. Nexus exists because that is not an authorization system, it is a hope.',
        ],
      },
      {
        heading: 'Architecture',
        body: [
          'Nexus is a policy-aware action router: every action an agent wants to take passes through an authority-governance layer before it executes, not after.',
          'Identity and credential handling are isolated into their own package (packages/identity-ref) with a dedicated vault connector (packages/connectors/vault), so credentials are never a first-class citizen of the routing or orchestration logic.',
          'A model/data-boundary and egress-governance layer (packages/vanguard) sits alongside the router: what a model is allowed to see and send outward is a separate, explicit concern from what actions it is allowed to trigger.',
          'A governed lexicon and compile layer (config/lexicon, config/compile, packages/contracts) turns declared intents into a fixed, checkable vocabulary instead of free-form strings.',
          'An MCP (Model Context Protocol) adapter (packages/adapters/mcp) and a shipped nexus-mcp-proxy binary integrate the router with the current agent-tooling ecosystem rather than a bespoke one-off interface.',
        ],
      },
      {
        heading: 'Policy and Access Control',
        body: [
          'Authorization is enforced through key-based roles for admins and approvers (keys/admins, keys/approvers), not a single shared secret.',
          'The system is tested against ten explicit adversarial and edge-case scenarios: default-deny, allow-read, allow-create, approval-approved, approval-denied, approval-timeout, replay-detected, policy-unsigned, broad-token-bypass, and delegation-exceeded.',
          'That list is the actual acceptance criteria for an authority-governance layer: it has to fail closed by default, and it has to be provably resistant to replay and delegation abuse, not just documented against them.',
        ],
      },
      {
        heading: 'Engineering Discipline',
        body: [
          'The rate limiter is explicitly documented as a single-process, in-memory implementation with no cross-instance guarantee, with a SQLite-backed replacement deferred to post-POC rather than silently overstated.',
          'A clean clone is expected to pass install, build, lint, typecheck, test, and a dedicated ci:gate before either CLI entry point (nexus, nexus-mcp-proxy) is considered provably working.',
        ],
      },
      {
        heading: 'Result',
        body: [
          "Nexus is the authority layer underneath the rest of this portfolio's AI-agent work: a real policy engine, a real identity/credential boundary, and a real MCP integration, not a wrapper around someone else's SaaS agent framework.",
        ],
      },
    ],
  },
  {
    slug: 'exnulla-site',
    title: 'ExNulla Site',
    kicker: 'Static-first portfolio + lab runtime',
    outcome:
      'A portfolio system engineered like a product surface: static-first rendering, deterministic builds, atomic release promotion, isolated live-status state, and a clean path for shipping demo artifacts without turning the main site into a JS swamp.',
    tags: ['astro', 'nginx', 'static-first', 'cicd', 'atomic'],
    repo: 'https://github.com/Thesis-Web/exnulla-site',
    links: [
      { label: 'Live site', href: 'https://exnulla.com' },
      { label: 'Repo', href: 'https://github.com/Thesis-Web/exnulla-site' },
    ],
    sections: [
      {
        heading: 'Problem',
        body: [
          'A serious portfolio cannot read like a brochure. It has to load fast, survive infra mistakes, and prove real engineering work without forcing the whole site into a heavy SPA runtime.',
          'The site also had to support embedded lab demos, public case studies, and iterative shipping on a single droplet without turning deployment into a trust fall.',
        ],
      },
      {
        heading: 'System Constraints',
        body: [
          'Production serving is static Nginx, not an always-on app server; this keeps the runtime simple and failure recovery legible.',
          'Atomic release discipline matters because a bad build can otherwise publish an empty or partial site. Build output is generated under site/dist, promoted into releases/<timestamp>, and only then exposed by flipping the current symlink.',
          'Dynamic behavior is isolated to sandboxed demo windows so normal site deploys remain static, fast, and easy to reason about.',
          'Interactive demos are built as separate artifacts and copied into /demos/<slug>/ so the main site remains fast while the lab can still host richer proof-of-work modules.',
        ],
      },
      {
        heading: 'Architecture',
        body: [
          'Astro is used as the static shell so content routes, project pages, CV, links, and documentation remain scanable and CDN-friendly by default.',
          'Project and lab metadata are centralized in siteConfig.ts, which gives a single source of truth for cards, detail routes, repo links, and public demo exposure.',
          'The deploy path is intentionally boring: build, verify version metadata, promote release, flip symlink, reload Nginx. That is the right kind of boring.',
          'Docker exists for deterministic build validation and provenance stamping, but production remains static-hosted. That separation is deliberate: reproducibility in CI without dragging container runtime complexity into the public site path.',
        ],
      },
      {
        heading: 'Engineering Value',
        body: [
          'This project demonstrates more than frontend polish; it demonstrates release hygiene, information architecture, public-proof packaging, and the ability to design for maintenance instead of demo-day optimism.',
          'The site is effectively a delivery chassis for future demos: build artifacts can be pinned, copied, deployed, and rolled back without rewriting the site architecture each time a new proof module ships.',
          'It also shows judgment: dynamic behavior is isolated to the smallest viable surface, while the public shell stays static, inspectable, and fast.',
        ],
      },
      {
        heading: 'Result',
        body: [
          'The result is a portfolio that behaves like production infrastructure: predictable build outputs, atomic promotion, rollback-friendly serving, and a clean route structure for case studies and demos.',
          'Most portfolio sites showcase taste; I chose to showcase operational discipline.',
        ],
      },
    ],
  },
  {
    slug: 'attest-pipeline',
    title: 'Attest Pipeline',
    kicker: 'Identity without disclosure',
    outcome:
      'Deterministic ingest pipeline for hostile KYC/AML payloads: canonicalization, SHA-based attestation, and cross-institution identity matching without creating a PII honeypot.',
    tags: ['attestation', 'identity', 'canonicalization', 'kyc', 'cryptography'],
    sections: [
      {
        heading: 'Problem',
        body: [
          'Traditional KYC pipelines tend to centralize sensitive user data, which creates a high-value PII target and operational risk across every institution that touches it.',
          'Institutions still need to detect duplicate or abusive account creation across regional banking partners without sharing raw personal data.',
        ],
      },
      {
        heading: 'Constraints',
        body: [
          'Input payloads are hostile-by-default JSON and cannot be trusted structurally or semantically on arrival.',
          'Equivalent payloads must yield equivalent attest artifacts across institutions.',
          'The system must avoid using raw PII as the core matching primitive.',
        ],
      },
      {
        heading: 'Approach',
        body: [
          'Sim wallets and simulated KYC/AML JSON payloads are generated, normalized, and canonicalized before hashing so that formatting variance does not change the resulting identity artifact.',
          'Regional banking partners receive the canonicalized payload form and produce signed SHA attestations rather than exchanging raw user identity records.',
          'The result is a stable, cryptographically matchable identity proof that supports cross-bank comparison while minimizing disclosure.',
        ],
      },
      {
        heading: 'Why It Matters',
        body: [
          'This closes an anti-gaming gap: the same person attempting to open accounts across multiple institutions can be matched through attest artifacts without each bank becoming a long-term PII warehouse.',
          'The design shifts the system from storing everything forever toward proving enough, disclosing less, and verifying deterministically.',
        ],
      },
      {
        heading: 'Result',
        body: [
          'KYC decisioning can operate on deterministic attest outputs instead of raw identity copies.',
          'Cross-bank identity matching becomes possible without turning the platform into a centralized honeypot of sensitive personal data.',
        ],
      },
    ],
  },

  {
    slug: 'stream-ops',
    title: 'Stream Ops',
    kicker: 'Reliable live production under operator constraints',
    outcome:
      'A streaming system treated as an operations problem: reduce hidden state, reduce operator fatigue, remove brittle hops, generate assets from code where useful, and standardize the path from “going live” to “recovering when something breaks.”',
    tags: ['obs', 'automation', 'ops', 'runbooks', 'streamerbot'],
    repo: 'https://github.com/Thesis-Web/exnulla-stream-ops',
    links: [{ label: 'Repo', href: 'https://github.com/Thesis-Web/exnulla-stream-ops' }],
    sections: [
      {
        heading: 'Problem',
        body: [
          'Live production fails in boring ways: unreadable docks, too many middle layers, audio routing confusion, scene drift, brittle chat visibility, and operator overload at exactly the moment attention is scarce.',
          'A stack built from ad hoc settings can appear to work right up until a stream is live; then every hidden dependency becomes a time bomb.',
        ],
      },
      {
        heading: 'Failure Analysis',
        body: [
          'One documented failure mode was the Restream-centered path: extra hop in the signal chain, fuzzy OBS dock rendering, poor readability, and harder debugging of where the stream path was actually broken.',
          'Chat visibility was also a production issue, not a cosmetic one. If chat is hard to read, delayed, or scattered across windows, operator response quality falls immediately.',
          'This is why the repo matters: it turns “settings I clicked once” into inspectable runbooks, scripts, overlays, and repeatable artifacts.',
        ],
      },
      {
        heading: 'Architecture Decisions',
        body: [
          'Restream was removed from the critical path and replaced with direct OBS Multi-RTMP output. Fewer hops means fewer black boxes and less ambiguity when diagnosing failure.',
          'Streamer.bot became the consolidated operator chat surface, with platform connections pulled into one tool rather than scattered between docks and browser tabs.',
          'PowerToys Always On Top was used as a practical operator-control decision: boring, local, effective.',
          'Browser overlays were kept simple and deterministic. The starting-soon countdown computes against a fixed deadline rather than decrementing state every second, which makes it resilient to timer drift and tab scheduling jitter.',
        ],
      },
      {
        heading: 'Generated Assets as Code',
        body: [
          'This repo is stronger than a checklist because it contains generated media and utilities, not just notes. The intro bumper is produced from Python frame generation and encoded through ffmpeg, which means a visual asset is reproducible from source rather than trapped in a video editor project file.',
          'Notification sounds are also generated programmatically. The WAV generator builds deterministic PCM assets, including a voice-ish chat cue synthesized from partials and noise rather than imported from a random sound pack.',
          'That matters architecturally: brand assets become versioned artifacts, not mystery blobs.',
        ],
      },
      {
        heading: 'Operating Model',
        body: [
          'The repository separates concerns cleanly: docs for runbooks and platform notes, tools for overlays and media generation, assets for committed production resources, and exports for OBS / Streamer.bot portability.',
          'This is the correct shape for a live-ops repo because it lowers machine-to-machine migration cost and makes rebuilds feasible after a hardware move or OS reinstall.',
          'In other words, it is not “stream setup”; it is configuration management for a human-operated live system.',
        ],
      },
      {
        heading: 'Result',
        body: [
          'The end state is a more deterministic live pipeline: direct outputs, consolidated operator view, reproducible countdown/media assets, and less dependence on fuzzy UI state.',
          'This is my transferable engineering signal: my ability to turn a fragile, high-pressure workflow into an auditable operating system.',
        ],
      },
    ],
  },
  {
    slug: 'space-server',
    title: 'Space Server',
    kicker: '50 kW orbital compute trade study',
    outcome:
      'A constraints-first engineering narrative around orbital AI infrastructure: power budgeting, GPU block sizing, thermal rejection, launch packaging, and the discipline to lock assumptions before pretending the architecture is real.',
    tags: ['systems', 'thermal', 'architecture', 'compute', 'trade-study'],
    repo: 'https://github.com/Thesis-Web/space-server-heat-dissipation',
    links: [{ label: 'Repo', href: 'https://github.com/Thesis-Web/space-server-heat-dissipation' }],
    sections: [
      {
        heading: 'Problem',
        body: [
          'Most “AI in space” conversation collapses into hand-waving almost immediately. The real problem is brutal: if you want meaningful compute in orbit, you must close the loop on power, thermal rejection, packaging, fault domains, and launch geometry at the same time.',
          'This case study starts in the right place: not with hype, but with a locked 50 kW electrical bus and a requirement to reason from there.',
        ],
      },
      {
        heading: 'Locked Assumptions',
        body: [
          'The compute baseline locks a 50 kW continuous node budget and treats H200-class accelerators as the payload class, in the 600–700 W per GPU band.',
          'The design abstracts repeatable GPU Blocks: 10 GPUs per block, plus host CPU, memory, local NVMe, and fabric. That is a real systems move because it creates a unit of scaling instead of free-form wishcasting.',
          'The baseline module target is roughly 6 GPU Blocks or about 60 GPUs, with payload trimmed to stay inside the electrical budget once pumps, avionics, thermal loops, and housekeeping are accounted for.',
        ],
      },
      {
        heading: 'Thermal Math',
        body: [
          'The core insight is radiation physics, not branding. Heat rejection follows q = epsilon * sigma * A * T^4, so radiator temperature dominates area requirements. Raising effective emission temperature changes the problem by orders of magnitude, not percentages. ',
          'At 50 kW and emissivity 0.9, a simplified blackbody-style radiator estimate is about 0.47 m^2 at 1200 K, versus about 121 m^2 at 300 K. That is a 256x area swing from temperature scaling alone. ',
          'That does not mean the design is solved; it means the repo is asking the correct first-order question: what thermal regime makes the architecture even worth packaging?',
        ],
      },
      {
        heading: 'Architecture Discipline',
        body: [
          'The docs separate compute baseline, launch packaging, and architecture assumptions rather than blending them into one giant speculative memo. That structure is important because it keeps the reader aware of what is locked, what is placeholder, and what is still an open item.',
          'Open items such as radiation mitigation strategy, crosslink power, exact GPU count after pump and HX parasitics, and launcher packaging limits are explicitly called out instead of buried. That is senior-level technical hygiene.',
          'Packaging philosophy is also framed correctly: rigid compute core, deployable radiators and arrays, single-fault containable module, fairing compatibility assumed but not falsely guaranteed.',
        ],
      },
      {
        heading: 'Why This Turns Heads',
        body: [
          'The value is not that the project claims a final orbital product; the value is that it demonstrates the ability to build a serious trade study with explicit boundaries, quantitative anchors, and traceable open questions.',
          'That is exactly the skill companies want in senior systems work: converting a seductive idea into a defensible architecture conversation before money and ego get too far ahead of physics.',
        ],
      },
      {
        heading: 'Result',
        body: [
          'This case study reads as systems engineering rather than futurist fan fiction: a bounded electrical budget, modular GPU packing, radiator-temperature sensitivity, and a packaging model that remains honest about what is not yet locked.',
          'It shows the difference between imagination and engineering judgment.',
        ],
      },
    ],
  },
];

/**
 * Proof-of-talent registry.
 * Keep this export stable in case other pages reference it.
 * Only list what is real and current; do not leave “todo” entries that imply live artifacts.
 */
export const PROOF_OF_TALENT = [
  {
    slug: 'intent-file-router',
    title: 'intent-file-router',
    subtitle: 'Deterministic intent → repo/file target plan',
    repo: 'https://github.com/Thesis-Web/exnulla-demos',
    demoPath: '/demos/intent-file-router/index.html',
    type: 'public',
    wow: 'Strict normalization + validation + deterministic plan output; tested + CI gated',
    status: 'live',
  },
] as const;

/**
 * Lab tiles shown on /lab.
 *
 * Rule: only ship real, working demos here.
 * If you need to sketch future work, use “Reference Templates” below (no demoPath),
 * so nothing looks live until it is.
 */
export const BASE_LAB_TILES: LabTile[] = [
  {
    name: 'Intent File Router',
    blurb:
      'Parses a natural-language intent and routes it to a canonical repo/file target. Demonstrates strict normalization, validation, and deterministic planning (with tests + CI gate).',
    tier: 2,
    tags: ['router', 'determinism', 'monorepo', 'tests'],
    href: '/lab',
    demoPath: '/demos/intent-file-router/index.html',
    docsPath: '/docs/intent-file-router',
    source: 'repo: exnulla-demos/apps/intent-file-router',
  },
  {
    name: 'Orbital Thermal Trade System',
    blurb:
      'Interactive orbital compute node thermal trade tool. Configure compute payload, thermal architecture, radiator sizing, and optional branches with runtime-authoritative outputs.',
    tier: 2,
    tags: ['orbital', 'thermal', 'systems', 'runtime'],
    href: 'https://orbital.exnulla.com',
    demoPath: 'https://orbital.exnulla.com',
    repo: 'https://github.com/Thesis-Web/space-server-heat-dissipation',
    source: 'repo: Thesis-Web/space-server-heat-dissipation',
  },
  {
    name: 'Identity Without Disclosure',
    blurb:
      'Public interactive simulator for predicate attestations: freshness, vendor-local commitments, and explicit epoch-bound bridging without exposing identity material.',
    tier: 2,
    tags: ['identity', 'privacy', 'protocol', 'simulator'],
    href: '/lab',
    demoPath: '/demos/identity-without-disclosure/index.html',
    docsPath:
      'https://github.com/Thesis-Web/exnulla-demos/blob/main/docs/engineering-specs/exnulla-demo-engineering-spec-identity-without-disclosure-1-0-0.md',
    repo: 'https://github.com/Thesis-Web/exnulla-demos',
    source: 'repo: Thesis-Web/exnulla-demos',
  },
  {
    name: 'Safe Agent Pipeline',
    blurb:
      'Cortex-informed control-plane walkthrough: a project manager ingests a problem, designs bounded headless workers, listens for liveness and completion signals, and admits only verified artifacts.',
    tier: 2,
    tags: ['agents', 'project-manager', 'listeners', 'artifacts'],
    href: '/lab',
    demoPath: '/demos/safe-agent-pipeline/index.html',
    docsPath:
      'https://github.com/Thesis-Web/exnulla-demos/blob/main/docs/engineering-specs/exnulla-demo-engineering-spec-safe-agent-pipeline-1-0-0.md',
    repo: 'https://github.com/Thesis-Web/exnulla-demos',
    source: 'repo: Thesis-Web/exnulla-demos',
  },
  {
    name: 'Content-Addressed Storage',
    blurb:
      'Store by what content is, not where you put it. Real client-side SHA-256 fingerprints, deduplication across addresses, an address that refuses to be silently repointed, and tampering caught the moment it is read back.',
    tier: 2,
    tags: ['storage', 'hashing', 'integrity', 'simulator'],
    href: '/lab',
    demoPath: '/demos/content-addressed-storage/index.html',
    docsPath:
      'https://github.com/Thesis-Web/exnulla-demos/blob/main/apps/content-addressed-storage/README.md',
    repo: 'https://github.com/Thesis-Web/exnulla-demos',
    source: 'repo: Thesis-Web/exnulla-demos',
  },
  {
    name: 'Conformance Runtime Engine',
    blurb:
      'LLM-backed runtime for regulated certification packages. Upload a package and receive source-cited engineering findings with a conformance-oriented workflow.',
    tier: 2,
    tags: ['conformance', 'runtime', 'engineering', 'audit'],
    href: 'https://cers.exnulla.com',
    demoPath: 'https://cers.exnulla.com',
    repo: 'https://github.com/Thesis-Web/conformance-engine-runtime-system',
    source: 'repo: Thesis-Web/conformance-engine-runtime-system',
  },
];

export const LAB_TILES: LabTile[] = [...BASE_LAB_TILES];

// The stack products and their plans (the Products page). OWNER WORDS 2026-12-24: Arch, Keel, Helm $5 a month or
// $50 a year each; Arch and Keel $10 / $100; Arch, Keel and Helm $12 / $120; the full stack with Cortex $20 / $200
// when Cortex is for sale; the founding price holds two years (his word of 12-24 12:26; he said 10 years at 08:05 and changed it); beta testing is free; Pulse is a service with its own
// price list and is in no stack plan. No price goes on a public page unless he gave it. The money itself lives in
// Stripe; the account page (/account/) reads it from there, so a change of price is made in both places.
export const ACCOUNT_HREF = '/account/';
export const STACK_PRODUCTS = [
  { key: 'arch', name: 'Arch', what: 'Specification Engineering Platform', href: '/arch/' },
  { key: 'keel', name: 'Keel', what: 'Agentic Software Development Platform', href: '/keel/' },
  { key: 'helm', name: 'Helm', what: 'AI Command Center & Cost Intelligence', href: '/helm/' },
] as const;
export const STACK_PLANS = [
  { key: 'arch', name: 'Arch', opens: ['Arch'], month: 5, year: 50 },
  { key: 'keel', name: 'Keel', opens: ['Keel'], month: 5, year: 50 },
  { key: 'helm', name: 'Helm', opens: ['Helm'], month: 5, year: 50 },
  { key: 'arch_keel', name: 'Arch and Keel', opens: ['Arch', 'Keel'], month: 10, year: 100 },
  {
    key: 'arch_keel_helm',
    name: 'Arch, Keel and Helm',
    opens: ['Arch', 'Keel', 'Helm'],
    month: 12,
    year: 120,
  },
] as const;
