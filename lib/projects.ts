/** Shared project data — single source of truth for the home grid, /work/[slug] case studies, the command palette, and the sitemap. */

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  role: string;
  year: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  /** Set when the codebase is private corporate code. Displayed as a badge on the case study. */
  privateNote?: string;
  highlights: string[];
  /** "Decisions & Trade-offs" section — why specific architectural choices were made */
  decisions?: { title: string; rationale: string }[];
  /** "Results" section — measured or scoped outcomes */
  results?: string[];
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: "clearmed",
    title: "ClearMed",
    tagline: "A multi-role healthcare authorization and HMO claims platform",
    description:
      "A full-stack healthcare authorization platform connecting patients, hospitals, pharmacies, laboratories, and HMOs in one secure workflow — submit, review, approve, and fulfill medical authorizations with real-time coverage tracking.",
    problem:
      "Healthcare pre-authorizations between hospitals and HMOs traditionally rely on phone calls, emails, and fragmented portals — delaying patient care for days and leaving patients with no visibility into their coverage limits or claim status.",
    role:
      "I designed and built the platform end-to-end across 8 role-gated dashboards (Patient, Doctor, Hospital Admin, Pharmacy, Lab, HMO Staff, HMO Admin, System Admin), implementing the Prisma/PostgreSQL schema, NextAuth authentication with staff MFA and lockout protection, org-scoped RBAC with permission overrides, and AES-256-GCM field-level encryption at rest.",
    year: "2025",
    image: "/clearmed.svg",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "NextAuth.js",
      "Tailwind CSS",
      "Radix UI",
    ],
    liveUrl: "https://github.com/Oluwasegun1/clearmed",
    githubUrl: "https://github.com/Oluwasegun1/clearmed",
    highlights: [
      "Architected a 5-stage authorization lifecycle (Request → HMO Review → Line-Item Decision → Clinical Fulfillment → Automated Coverage Utilisation) across 8 distinct user roles",
      "Built org-scoped RBAC with customizable role presets (Doctor, Pharmacist, Lab Tech, Claims Officer) and per-user permission grant/revoke overrides",
      "Implemented AES-256-GCM field-level encryption at rest for sensitive PHI (patient membership numbers, clinical diagnosis notes, and supporting documents)",
      "Hardened authentication with NextAuth JWT sessions, mandatory staff MFA, 5-attempt account lockout, endpoint rate limiting, and comprehensive security audit logging",
    ],
    decisions: [
      {
        title: "Line-item authorization & fulfillment model",
        rationale:
          "Instead of approving or rejecting an entire hospital visit as a single block, each requested service (consultation, lab test, medication, procedure) is modeled as an independent AuthorizationItem. HMO reviewers can approve urgent care while flagging specific imaging for more info, and pharmacy/lab staff fulfill only their respective approved items.",
      },
      {
        title: "Application-layer AES-256-GCM encryption for PHI",
        rationale:
          "Database-level disk encryption doesn't protect sensitive fields from raw query exposure or log leaks. Encrypting patient membership numbers, diagnosis notes, and document references with AES-256-GCM (authenticated encryption with per-record IVs and auth tags) before Prisma writes ensures PHI stays ciphertext at rest.",
      },
      {
        title: "Dual-layer RBAC (System UserRole + OrgMembership overrides)",
        rationale:
          "Edge middleware enforces coarse portal isolation (/personal, /hospital, /hmo, /admin) via JWT claims, while fine-grained action permissions (e.g., HOSP_APPROVE_REQUESTS, HMO_APPROVE_CLAIMS) are evaluated from org-scoped roles with per-member grant/revoke overrides.",
      },
    ],
    results: [
      "Unified 8 healthcare stakeholder roles (patients, doctors, hospital admins, pharmacists, lab techs, HMO reviewers, HMO admins, system admins) into a single connected platform",
      "Automated real-time patient coverage calculation — deducting fulfilled service costs against annual Naira limits and coverage percentages immediately upon care delivery",
      "Full security and compliance audit trail capturing login attempts, lockouts, MFA verifications, and every authorization state transition",
    ],
    featured: true,
  },
  {
    slug: "linguaclass",
    title: "LinguaClass",
    tagline: "An AI lesson intelligence platform for live language teaching",
    description:
      "A Turborepo monorepo platform that turns live language tutoring sessions into structured, CEFR-aligned (A1–C2) learning records — combining LiveKit video classrooms, speech-to-text transcripts, and Gemini AI analysis with a teacher-in-the-loop review workflow.",
    problem:
      "During live 1-on-1 language lessons, teachers split their attention between keeping conversation flowing and scribbling down grammar slips or new vocabulary. Students leave class with scattered chat notes and quickly forget spoken corrections between sessions.",
    role:
      "I architected the Turborepo monorepo (@workspace/ui, @workspace/database, apps/web) and built the teacher and student portals, LiveKit video classroom integration, consent-gated recording pipeline, and Gemini Lesson Intelligence engine that extracts 8 structured learning dimensions for teacher verification.",
    year: "2025",
    image: "/linguaclass-2.tiff",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Turborepo",
      "Gemini AI",
      "LiveKit",
      "Prisma",
      "Supabase",
    ],
    liveUrl: "https://github.com/Oluwasegun1/linguaclass",
    githubUrl: "https://github.com/Oluwasegun1/linguaclass",
    highlights: [
      "Built a Gemini AI Lesson Intelligence pipeline that analyzes speaker-diarized lesson transcripts to extract CEFR-classified vocabulary (with IPA & context examples), grammar corrections, and targeted homework",
      "Designed a 'Teacher-in-the-Loop' review workflow (SUGGESTED → ACCEPTED / EDITED / DISMISSED) so AI-extracted vocabulary and grammar rules only enter the student's knowledge bank after teacher approval",
      "Integrated LiveKit WebRTC video classrooms with explicit per-participant ConsentRecord gating before session recording or transcription can start",
      "Structured as a Turborepo monorepo with shared shadcn/ui design tokens (@workspace/ui) and a shared Prisma/PostgreSQL package (@workspace/database)",
    ],
    decisions: [
      {
        title: "Teacher-in-the-loop state machine (AI Proposes, Teacher Decides)",
        rationale:
          "Language pedagogy requires nuance that raw LLM output can miss. Every AI-generated grammar correction, vocabulary item, and assignment feedback draft is persisted with AIStatus = SUGGESTED and remains invisible to the student until the teacher accepts or edits it.",
      },
      {
        title: "Consent-enforced recording & minor protection",
        rationale:
          "Session recordings and transcripts are gated at the application layer by a mandatory ConsentRecord per participant, with GuardianContact support for minor students and automated storage retention expiry.",
      },
      {
        title: "Turborepo monorepo with shared packages",
        rationale:
          "Separating @workspace/database (Prisma schema & client) and @workspace/ui (components & CSS tokens) from the Next.js app keeps build caching fast and enforces clean boundaries between UI primitives and data access.",
      },
    ],
    results: [
      "Eliminated manual note-taking during live conversational tutoring while preserving 100% of spoken grammar corrections and CEFR-tagged vocabulary",
      "Shipped an interactive multi-language live simulator (French B2, Spanish B1, German C1) demonstrating real-time transcript-to-intelligence synthesis",
      "Unified courses, live video sessions, assignments, audio/written submissions, and 6-axis skill progress tracking (speaking, listening, reading, writing, grammar, vocabulary) in one platform",
    ],
    featured: true,
  },
  {
    slug: "docmigration",
    title: "DocMigration",
    tagline: "A source-verified career migration & licensing hub for clinicians",
    description:
      "A Progressive Web App (PWA) and modular monolith helping Nigerian-trained and internationally trained doctors navigate international medical registration and immigration pathways, screen eligibility, track dependency-aware tasks, and plan costs — with every requirement traced to an official regulator source.",
    problem:
      "Doctors planning international licensing and migration face scattered, rapidly changing rules across medical councils and immigration authorities, relying on unverified word-of-mouth timelines that lead to costly exam or application mistakes.",
    role:
      "I designed and built the Next.js 16 modular monolith, data-driven Prisma/Supabase schema (30+ models), deterministic pathway screening engine, dependency-aware task planner, and offline-first IndexedDB caching and form autosave hooks optimized for intermittent mobile connections.",
    year: "2025",
    image: "/docmigration-2.tiff",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "Prisma",
      "TanStack Query",
      "Zod",
      "Playwright",
    ],
    liveUrl: "https://github.com/Oluwasegun1/docmigration",
    githubUrl: "https://github.com/Oluwasegun1/docmigration",
    highlights: [
      "Enforced an 'Honest Certainty & Show the Source' architecture where <RequirementCard> structurally requires verification status, verified date, and an allow-listed official regulator URL before rendering",
      "Built a deterministic pathway screening engine that evaluates clinician profiles against versioned pathway criteria (met | not_met | unknown) without hallucinated probabilities",
      "Implemented dependency-aware migration plans (PlanTask with cycle prevention, irreversible-payment warnings, and non-destructive version upgrade proposals)",
      "Engineered offline-first resilience with IndexedDB plan/requirement mirroring and debounced React Hook Form + Zod draft autosave for slow 4G connections",
    ],
    decisions: [
      {
        title: "Data-driven reference & regulatory versioning",
        rationale:
          "Countries, professions, profile schemas, and pathway rules live in immutable versioned database rows (PathwayVersion, ProfileSchema) rather than hardcoded UI conditionals — allowing new destination countries or professions to launch via data rows without code deploys.",
      },
      {
        title: "Structural enforcement of 'Next Step First' & source citations",
        rationale:
          "Every primary screen renders at most one PrimaryAction button (verified by Playwright E2E assertions), and publishing is blocked at the service and database layers if a requirement lacks a regulator source from an approved domain.",
      },
      {
        title: "IndexedDB offline mirror + Zod-validated autosave",
        rationale:
          "To support busy clinicians on mobile networks, saved plans and cached requirement snapshots mirror to IndexedDB with explicit staleness timestamps, while multi-step intake forms autosave locally and clear on sign-out.",
      },
    ],
    results: [
      "Delivered a strict-TypeScript modular monolith (Routes → Features → Services → Policies → Repositories) backed by Vitest unit tests and Playwright E2E quality gates",
      "Shipped 8 interactive onboarding, eligibility, and waitlist flows dynamically driven by reference data for medical and allied health professions",
      "Maintained a <150 KB gzipped initial JS performance budget using React Server Components by default",
    ],
  },
  {
    slug: "tifemedic",
    title: "TifeMedic",
    tagline: "A healthcare consulting & medical outreach agency platform",
    description:
      "A conversion-focused web platform for Nigeria's medical outreach and healthcare consulting agency — enabling corporate organizations, NGOs, and communities to scope, configure, and request turnkey medical missions, workplace wellness programs, and verified clinical staffing.",
    problem:
      "Organizations planning community medical outreaches or corporate wellness screenings struggled to scope clinical services, estimate beneficiary logistics, and coordinate licensed medical personnel without lengthy back-and-forth phone consultations.",
    role:
      "I designed and built the full-stack Next.js 16 platform, including the interactive 5-step outreach configurator (/plan-an-outreach), deep-linked service pre-selection, Resend transactional email dispatch pipeline, and Schema.org MedicalOrganization structured data for local SEO.",
    year: "2025",
    image: "/tifemedic.tiff",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Resend",
      "JSON-LD SEO",
    ],
    liveUrl: "https://tifemedic.com",
    githubUrl: "https://github.com/Oluwasegun1/tifemedic",
    highlights: [
      "Built a 5-step interactive Medical Outreach Planner (/plan-an-outreach) capturing beneficiary scale, clinical service bundles, site logistics, and budget tiers",
      "Implemented URL search-param deep linking (?service=...) from the 2×2 services bento grid directly into pre-configured outreach request steps",
      "Integrated Resend API routes for formatted transactional email notifications to the clinical operations desk with inline error recovery",
      "Engineered comprehensive technical SEO with Schema.org MedicalOrganization + MedicalProcedure JSON-LD graph, OpenGraph metadata, and custom scroll-reveal animations",
    ],
    decisions: [
      {
        title: "Progressive 5-step outreach configurator over a long static form",
        rationale:
          "Scoping a medical mission involves 15+ fields across contact info, event dates, beneficiary headcount, 7 clinical service modules, and site logistics. Breaking this into a 5-step wizard with a live review summary reduces form abandonment and produces structured briefs for the clinical team.",
      },
      {
        title: "CSS + IntersectionObserver animations over heavy runtime libraries",
        rationale:
          "Using lightweight CSS keyframe animations and a custom AnimationProvider keeps bundle size minimal and ensures fast First Contentful Paint on mobile networks across Nigeria.",
      },
    ],
    results: [
      "Streamlined medical outreach intake into a structured 5-step digital workflow with automated email dispatch to the operations team",
      "Delivered rich Schema.org MedicalOrganization structured data and OpenGraph previews targeting healthcare consulting and corporate wellness searches in Nigeria",
    ],
  },
  {
    slug: "goagent",
    title: "GoAgent",
    tagline: "A multi-vertical supplier dashboard for travel and hospitality",
    description:
      "A B2B platform for Gopaddi's supplier network. Agents manage travel, hotel, restaurant, POS, and workspace bookings from a single dashboard — alongside CRM tools, in-app VOIP calling via Callpad, a multi-currency wallet, AI-powered features, and real-time analytics.",
    problem:
      "Gopaddi's supplier ecosystem spanned multiple verticals but had no unified agent interface. Suppliers needed one dashboard to manage bookings, communicate with clients, track revenue, and access tools across all verticals without context-switching between separate apps.",
    role:
      "I worked across multiple verticals building and maintaining feature modules, shared components, and route files. Contributed to the Callpad VOIP integration, wallet transaction flows, multi-vertical routing architecture, and analytics views.",
    year: "2024",
    image: "/goagent.png",
    technologies: ["React", "TypeScript", "Redux Toolkit", "TanStack Query", "Tailwind CSS", "Shadcn UI", "React Router"],
    liveUrl: "https://supplier.gopaddi.com/en/",
    privateNote: "Closed-source — company code on Azure DevOps (Voyatek Group). Live app linked above.",
    highlights: [
      "Contributed to a large multi-vertical SPA spanning travel, hotel, restaurant, POS, and workspace booking flows across 13 verticals",
      "Integrated Callpad VOIP SDK for in-app calling and built wallet flows with multi-currency support and transaction history",
      "Built feature-scoped modules with lazy-loaded routes, shared UI primitives, and Redux/TanStack Query state layers",
      "Implemented end-to-end API payload encryption (RSA-OAEP + AES-256-GCM) via Axios interceptors, protecting data across all supplier flows",
    ],
    decisions: [
      {
        title: "Redux Toolkit + TanStack Query (dual state layers)",
        rationale:
          "Redux Toolkit owns complex cross-vertical UI state — active booking context, wallet balance, VOIP call status — that multiple routes read simultaneously. TanStack Query handles all server state with stale-while-revalidate caching; this split prevents cache invalidation from triggering unrelated UI re-renders and keeps bundle size predictable via code splitting.",
      },
      {
        title: "Feature-folder structure",
        rationale:
          "With 13 verticals in a single SPA, a flat components/ directory would have created merge conflicts and unclear ownership. Each vertical owns its own feature/ folder (routes, components, hooks, types) — a team member can ship a restaurant feature without touching travel code.",
      },
      {
        title: "Axios interceptors for E2E encryption",
        rationale:
          "Centralising RSA-OAEP + AES-256-GCM encryption in request/response interceptors means individual feature developers don't need to handle crypto themselves, reducing the risk of missed encryption at the call site.",
      },
    ],
    results: [
      "Consolidated 13 travel and hospitality verticals into a single supplier SPA — eliminating the need for separate portals",
      "End-to-end payload encryption rolled out across all supplier API traffic via a single interceptor layer",
      "Lazy-loaded route splitting reduced initial JS bundle size and improved time-to-interactive on slower connections",
    ],
    featured: true,
  },
  {
    slug: "gopaddi-hr",
    title: "Gopaddi HR",
    tagline: "An enterprise HR management platform",
    description:
      "A full-featured HR platform covering the complete employee lifecycle — recruitment pipelines, onboarding, payroll, leave and shift management, attendance tracking, role-based permissions, and smart document generation — with bilingual (EN/FR) support.",
    problem:
      "HR teams were operating across disconnected tools with no unified view of employee data, leave schedules, or payroll. The platform needed to consolidate every HR workflow into a single, permissions-aware product while scaling cleanly across a large multi-feature codebase.",
    role:
      "I built and maintained feature modules across the HR dashboard — including employee management, leave requests, shift scheduling, and document workflows — using a strict feature-folder architecture, TanStack Query for server state, and Zustand for UI state.",
    year: "2025",
    image: "/gopaddi-hr.png",
    technologies: ["React 19", "TypeScript", "TanStack Query", "Zustand", "Tailwind CSS", "Axios", "i18next"],
    liveUrl: "https://workforce.gopaddi.com/en/",
    privateNote: "Closed-source — company code on Azure DevOps (Voyatek Group). Live app linked above.",
    highlights: [
      "Built 30+ RBAC-gated feature modules covering payroll, leave, attendance, recruitment ATS, and multi-entity org management",
      "Implemented shared TanStack Query caching across HR modules — eliminating duplicate API requests and ensuring consistent data across views",
      "Delivered bilingual (EN/FR) i18next support across all modules using scoped translation namespaces",
      "Integrated Flutterwave for payroll funding and payslip generation; built recruitment ATS with Kanban pipeline and public careers board",
    ],
    decisions: [
      {
        title: "Zustand for UI state, TanStack Query for server state",
        rationale:
          "HR dashboards have two very different state problems: ephemeral UI state (modal open, active tab, form step) that belongs in the component tree, and server data (leave balances, payroll runs) that needs caching, background refetching, and invalidation. Mixing them in a single store creates unnecessary re-renders. Zustand's small API handles UI state with zero boilerplate; TanStack Query owns server state with stale-while-revalidate semantics — each tool does one job well.",
      },
      {
        title: "Feature-folder architecture",
        rationale:
          "An HR platform with 30+ modules (payroll, leave, attendance, recruitment…) can't be maintained in a flat components/ directory. Co-locating each feature's routes, components, hooks, and types in a features/[name]/ folder gives clear ownership, makes PRs easier to review, and prevents accidental coupling between unrelated modules.",
      },
      {
        title: "Scoped i18n namespaces (i18next)",
        rationale:
          "Loading all EN/FR strings into a single namespace would cause a large initial bundle and make translations hard to manage across 30+ modules. Scoped namespaces (leave.json, payroll.json…) load lazily per route, keep translation files small and PR-reviewable, and make it easy to hand off individual namespaces to translators.",
      },
    ],
    results: [
      "Consolidated HR operations for an enterprise workforce platform into 30+ RBAC-gated modules — replacing disconnected spreadsheet and manual workflows",
      "Shared TanStack Query caching cut duplicate API requests across views, reducing server load on high-traffic HR screens",
      "Full EN/FR bilingual coverage delivered across all modules — enabling rollout to French-speaking enterprise clients",
      "Recruitment ATS with Kanban pipeline and public careers board shipped end-to-end within the same codebase",
    ],
  },
  {
    slug: "gopaddi",
    title: "Gopaddi",
    tagline: "A social-first travel booking ecosystem",
    description:
      "A comprehensive travel ecosystem merging social networking with booking capabilities. Users plan trips, book flights and hotels, explore a dynamic travel marketplace, and interact with travel content.",
    problem:
      "Travel planning is fragmented across booking sites, social recommendations, and itinerary tools. Gopaddi needed a single, responsive product surface that felt as fluid as a social feed while still handling real booking flows.",
    role:
      "I built the responsive UI layer end-to-end for live streaming pages, trip-planning dashboards, and business service listings, integrating against REST APIs and collaborating closely with design on interaction details.",
    year: "2024",
    image: "/gopaddi.png",
    technologies: ["React", "Next.js", "Axios", "Tailwind CSS", "API Integration"],
    liveUrl: "https://www.gopaddi.com/",
    privateNote: "Closed-source — company code on Azure DevOps (Voyatek Group). Live app linked above.",
    highlights: [
      "Shipped a responsive trip-planning dashboard used across booking, discovery, and social flows serving 10,000+ registered users",
      "Built live-streaming UI with real-time state handling and graceful fallback states",
      "Integrated a marketplace listing system against REST APIs with pagination and filtering",
    ],
    decisions: [
      {
        title: "Next.js for SSR on public-facing pages",
        rationale:
          "Discovery and marketplace pages are crawled by search engines — server-rendering them ensures content is indexed immediately and time-to-first-byte stays fast even for users on slow mobile connections in target markets.",
      },
    ],
    results: [
      "Platform serves 10,000+ registered users and 100+ partner businesses",
      "Social and booking flows unified into a single responsive surface — reducing the need for separate apps per use case",
    ],
  },
  {
    slug: "discovatrips",
    title: "DiscovaTrips",
    tagline: "A curated travel discovery platform",
    description:
      "A travel discovery platform inspiring wanderlust through curated experiences. Users explore themed trips, view highlights shared by fellow travelers, and engage with destination content.",
    problem:
      "The team needed a content-forward discovery experience — closer to a media product than a booking form — that still funneled cleanly into trip engagement and profile interactions.",
    role:
      "I developed the frontend components for trip browsing, highlight galleries, and interactive traveler profiles, focusing on motion-aware, image-heavy layouts that stayed performant on mobile.",
    year: "2024",
    image: "/discova.png",
    technologies: ["React", "Next.js", "Framer Motion", "Axios", "Tailwind CSS"],
    liveUrl: "https://www.discovatrips.com",
    privateNote: "Closed-source — company code on Azure DevOps (Voyatek Group). Live app linked above.",
    highlights: [
      "Built a themed-trip browsing experience with smooth, motion-driven transitions",
      "Implemented a highlight gallery pattern reused across traveler profiles",
      "Optimized image-heavy views for fast mobile load times with Next.js Image and lazy loading",
    ],
    decisions: [
      {
        title: "Framer Motion for declarative animation",
        rationale:
          "A discovery product lives or dies on feel. Framer Motion's layout animations and shared-element transitions gave the gallery and trip-card interactions an app-like quality without hand-rolling requestAnimationFrame logic. Animations are conditionally skipped via prefers-reduced-motion.",
      },
    ],
    results: [
      "Image-heavy gallery pages optimized for mobile — core screens load within LCP budget using Next.js Image with blur placeholders",
      "Highlight gallery component reused across 3+ traveler-profile page types without modification",
    ],
  },
  {
    slug: "iphone-15-pro",
    title: "Apple iPhone 15 Pro",
    tagline: "A high-fidelity marketing page recreation",
    description:
      "A high-fidelity recreation of Apple's iPhone 15 Pro landing page, featuring GSAP-powered scroll animation and 3D camera interactions with Three.js.",
    problem:
      "Apple's product pages are a well-known benchmark for scroll-driven storytelling. The goal was to faithfully reproduce that motion language — not just the visuals — as a deliberate animation-engineering exercise.",
    role:
      "I implemented the full scroll-timeline choreography: pinned sections, scroll-scrubbed camera moves, and a Three.js-driven 3D model sequence synced to GSAP's ScrollTrigger.",
    year: "2023",
    image: "/iphoneImage.png",
    technologies: ["React", "Three.js", "GSAP", "Tailwind CSS"],
    liveUrl: "https://iphone-15-lac-xi.vercel.app/",
    githubUrl: "https://github.com/Oluwasegun1/IPHONE-15",
    highlights: [
      "Reproduced Apple's pinned-scroll storytelling pattern with GSAP ScrollTrigger",
      "Synced a Three.js 3D model sequence to scroll position for camera/product transitions",
      "Kept scroll-jacked sections performant with careful animation batching",
    ],
    decisions: [
      {
        title: "Three.js + GSAP ScrollTrigger (not a CSS-only approach)",
        rationale:
          "The 3D model needs to respond to scroll position in real time — CSS scroll animations can't drive WebGL uniforms. GSAP ScrollTrigger was chosen as the single orchestration layer to avoid two independent scroll listeners fighting each other.",
      },
    ],
    results: [
      "Recreation exercise completed — publicly viewable with full source code on GitHub",
      "Demonstrates GSAP ScrollTrigger + Three.js integration, used as an animation engineering reference",
    ],
  },
  {
    slug: "gerich-restaurant",
    title: "Gerich Restaurant",
    tagline: "A restaurant landing page with reservations",
    description:
      "A visually striking landing page for a restaurant brand, featuring featured dishes, chef specials, open hours, and reservations.",
    problem:
      "A local restaurant brand needed a landing page that reads as premium on first load, with a reservation path that didn't get lost among the marketing content.",
    role:
      "I owned layout structure, navigation, and responsive behavior across breakpoints, keeping the reservation call-to-action visible without competing with the visual storytelling.",
    year: "2023",
    image: "/restaurant-landing.png",
    technologies: ["React", "Next.js", "Tailwind CSS", "Redux"],
    liveUrl: "https://gerich-restaurants.vercel.app/",
    githubUrl: "https://github.com/Oluwasegun1/gerich-resturants",
    highlights: [
      "Designed an information hierarchy that keeps reservations one tap away on mobile",
      "Built a featured-dishes section with lightweight, dependency-free image transitions",
      "Managed shared UI state with Redux across the menu and reservation flows",
    ],
    results: [
      "Landing page delivered with public source code — demonstrating responsive layout and Redux state management patterns",
    ],
  },
  {
    slug: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    tagline: "Ensemble ML models for financial fraud classification",
    description:
      "Trained and compared ensemble models (XGBoost, Random Forest, KNN, Logistic Regression) to classify fraudulent credit card transactions. Evaluated with precision-recall curves and F1 scores to handle class imbalance.",
    problem:
      "Credit card fraud datasets are highly imbalanced, making naive accuracy a misleading metric. The challenge was selecting and tuning models that maximise recall on the minority fraud class without flooding the fraud queue with false positives.",
    role:
      "End-to-end ML pipeline: data preprocessing and resampling, feature engineering, training four model variants, hyperparameter tuning, and comparative evaluation using precision-recall curves and F1 scoring.",
    year: "2024",
    image: "/restaurant-landing.png",
    technologies: ["Python", "Scikit-Learn", "XGBoost", "Random Forest", "Pandas"],
    liveUrl: "https://github.com/Oluwasegun1",
    githubUrl: "https://github.com/Oluwasegun1",
    highlights: [
      "Compared XGBoost, Random Forest, KNN, and Logistic Regression on a heavily imbalanced dataset",
      "Used precision-recall curves and F1 scores to evaluate classifier performance beyond raw accuracy",
      "Applied resampling techniques to improve recall on the minority fraud class",
    ],
    results: [
      "XGBoost achieved highest F1 on minority fraud class after SMOTE resampling — outperforming baseline logistic regression",
    ],
  },
  {
    slug: "react-jobs",
    title: "React Job Platform",
    tagline: "A developer-focused job board",
    description:
      "A modern job board built exclusively for React developers. Users browse curated listings, post openings, and manage applications with dynamic filtering.",
    problem:
      "Generic job boards bury React-specific roles in noise. This platform needed fast, dynamic filtering and a posting flow simple enough for small teams to actually use.",
    role:
      "I built the full frontend: listing/filter UI, form-driven job posting, and application management, with an emphasis on a clean, developer-friendly interface.",
    year: "2023",
    image: "/job.png",
    technologies: ["React", "Tailwind CSS"],
    liveUrl: "https://react-jobs-iota-flax.vercel.app/",
    githubUrl: "https://github.com/Oluwasegun1/react-jobs",
    highlights: [
      "Built dynamic multi-criteria filtering without a backend query layer",
      "Designed a job-posting form flow with clear inline validation",
      "Kept the listing UI fast and scannable for a developer audience",
    ],
    results: [
      "Open-source demo with full source on GitHub — illustrating form validation and dynamic filter patterns in plain React",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return { prev, next };
}
