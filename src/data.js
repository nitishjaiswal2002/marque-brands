const SERVICES = [
  // Pillar 1: Franchise & Business Expansion Solutions (9)
  {
    id: `exp-directory`,
    pillar: `expansion`,
    pillarLabel: `Franchise & Expansion`,
    track: `Investors`,
    title: `Business Directory`,
    desc: `Curated marketplace connecting qualified investors with 18,000+ vetted brands across 10+ high-growth sectors.`,
    kpi: `18,000+ Brands`,
    kpiLabel: `Vetted network`,
    timeline: `Immediate`,
    deliverables: [
      `Verified unit-economics profiles across Retail, Food, Wellness, Education & Auto`,
      `Capital-tier filtering (INR 15L–50L, 50L–75L, 1Cr+)`,
      `Direct territory availability heatmaps across Tier 1–3 cities`
    ]
  },
  {
    id: `exp-onboarding`,
    pillar: `expansion`,
    pillarLabel: `Franchise & Expansion`,
    track: `Brands`,
    title: `Investor & Brand Onboarding`,
    desc: `Structured dual-sided qualification and matching engine pairing high-intent franchisees with scalable brands.`,
    kpi: `3.2x Faster`,
    kpiLabel: `Partner matching`,
    timeline: `2–4 Weeks`,
    deliverables: [
      `Financial capacity & operational readiness scoring for prospective investors`,
      `Brand expansion readiness audit and partner persona blueprint`,
      `Dedicated Key Account Manager orchestration from intro to signing`
    ]
  },
  {
    id: `exp-deal`,
    pillar: `expansion`,
    pillarLabel: `Franchise & Expansion`,
    track: `Brands`,
    title: `Deal Structuring`,
    desc: `Commercial modeling for FOFO, FOCO, master franchise, and multi-unit area development agreements.`,
    kpi: `94% Closure`,
    kpiLabel: `Structured terms`,
    timeline: `3–5 Weeks`,
    deliverables: [
      `Royalty, franchise fee, and supply-chain margin architecture`,
      `Territory exclusivity schedules and minimum performance covenants`,
      `Commercial negotiation support to align franchisor and operator incentives`
    ]
  },
  {
    id: `exp-legal`,
    pillar: `expansion`,
    pillarLabel: `Franchise & Expansion`,
    track: `Brands`,
    title: `Legal & Compliance`,
    desc: `End-to-end franchise documentation, trademark protection, and cross-border regulatory governance.`,
    kpi: `100% Audit`,
    kpiLabel: `Contract readiness`,
    timeline: `2–3 Weeks`,
    deliverables: [
      `Master, regional, and unit franchise agreement drafting`,
      `IP licensing clauses, non-compete covenants, and dispute resolution frameworks`,
      `Disclosure documentation and statutory compliance checklists`
    ]
  },
  {
    id: `exp-research`,
    pillar: `expansion`,
    pillarLabel: `Franchise & Expansion`,
    track: `Investors`,
    title: `Market Research`,
    desc: `Granular catchment intelligence, demographic demand modeling, and competitor saturation analysis.`,
    kpi: `120+ Cities`,
    kpiLabel: `Catchment data`,
    timeline: `2 Weeks`,
    deliverables: [
      `Tier-2 and Tier-3 purchasing power and footfall feasibility reports`,
      `Category white-space scoring and cannibalization risk modeling`,
      `Unit-level revenue sensitivity scenarios by micro-market`
    ]
  },
  {
    id: `exp-ma`,
    pillar: `expansion`,
    pillarLabel: `Franchise & Expansion`,
    track: `Investors`,
    title: `Mergers & Acquisitions`,
    desc: `Buy-side and sell-side transaction advisory for established consumer brands and multi-unit operators.`,
    kpi: `End-to-End`,
    kpiLabel: `M&A execution`,
    timeline: `8–16 Weeks`,
    deliverables: [
      `Target origination, blind teasers, and confidential information memoranda`,
      `Commercial & operational due diligence across multi-outlet networks`,
      `Term-sheet negotiation and post-merger integration playbooks`
    ]
  },
  {
    id: `exp-valuation`,
    pillar: `expansion`,
    pillarLabel: `Franchise & Expansion`,
    track: `Brands`,
    title: `Business Valuation`,
    desc: `Institutional-grade brand, royalty-stream, and enterprise valuation using DCF and comparable multiples.`,
    kpi: `Board-Ready`,
    kpiLabel: `Valuation report`,
    timeline: `2–3 Weeks`,
    deliverables: [
      `Discounted cash flow (DCF) and EBITDA multiple benchmarking`,
      `Intangible brand equity and franchise network royalty appraisal`,
      `Sensitivity matrices for equity raises or partial exits`
    ]
  },
  {
    id: `exp-capital`,
    pillar: `expansion`,
    pillarLabel: `Franchise & Expansion`,
    track: `Investors`,
    title: `Capital Services`,
    desc: `Growth equity placement, structured debt syndication, and franchise capex financing solutions.`,
    kpi: `15L–10Cr+`,
    kpiLabel: `Capital bands`,
    timeline: `4–8 Weeks`,
    deliverables: [
      `Investor pitch decks and institutional financial model preparation`,
      `Lender & private equity syndication for multi-unit expansion`,
      `Working capital optimization for inventory-heavy retail formats`
    ]
  },
  {
    id: `exp-licensing`,
    pillar: `expansion`,
    pillarLabel: `Franchise & Expansion`,
    track: `Brands`,
    title: `Brand Licensing`,
    desc: `Strategic trademark extensions, merchandise licensing, and international co-branding partnerships.`,
    kpi: `+28% Reach`,
    kpiLabel: `Category extension`,
    timeline: `4–6 Weeks`,
    deliverables: [
      `Brand architecture assessment for adjacent consumer categories`,
      `Licensee sourcing, minimum guarantee structuring, and quality governance`,
      `Cross-border licensing entry strategies across MENA, APAC & Europe`
    ]
  },

  // Pillar 2: Digital Transformation & Tech Solutions (7)
  {
    id: `dig-strategy`,
    pillar: `digital`,
    pillarLabel: `Digital & Tech`,
    track: `Enterprise`,
    title: `Digital Strategy Consulting`,
    desc: `Executive technology roadmaps aligning omnichannel commerce, data platforms, and unit economics.`,
    kpi: `90-Day`,
    kpiLabel: `Transformation plan`,
    timeline: `3–4 Weeks`,
    deliverables: [
      `Legacy stack audit and cloud-native modernization blueprint`,
      `Build-vs-buy vendor architecture and TCO modeling`,
      `Phased KPI milestones tied to store-level EBITDA impact`
    ]
  },
  {
    id: `dig-automation`,
    pillar: `digital`,
    pillarLabel: `Digital & Tech`,
    track: `Enterprise`,
    title: `Process Automation`,
    desc: `Intelligent workflow orchestration, RPA bots, and automated franchise royalty & POS reconciliation.`,
    kpi: `-42% Manual`,
    kpiLabel: `Ops overhead`,
    timeline: `4–6 Weeks`,
    deliverables: [
      `Automated daily POS-to-ERP sales and royalty settlement pipelines`,
      `RPA workflows for vendor invoicing, inventory alerts, and compliance`,
      `Digital SOP checklists with real-time store audit dashboards`
    ]
  },
  {
    id: `dig-uxui`,
    pillar: `digital`,
    pillarLabel: `Digital & Tech`,
    track: `Enterprise`,
    title: `UX/UI Design & Optimization`,
    desc: `Minimalist, conversion-engineered web and mobile product interfaces built on unified design systems.`,
    kpi: `+38% Conv.`,
    kpiLabel: `UX lift benchmark`,
    timeline: `3–6 Weeks`,
    deliverables: [
      `Tokenized multi-brand design system (Desktop & Mobile responsive)`,
      `Interactive prototypes, usability testing, and WCAG AA accessibility`,
      `High-velocity checkout, partner portal, and booking flow redesigns`
    ]
  },
  {
    id: `dig-agile`,
    pillar: `digital`,
    pillarLabel: `Digital & Tech`,
    track: `Enterprise`,
    title: `Agile Transformation`,
    desc: `Cross-functional product pods, CI/CD release governance, and outcome-driven engineering velocity.`,
    kpi: `2.5x Speed`,
    kpiLabel: `Release cadence`,
    timeline: `6–8 Weeks`,
    deliverables: [
      `Pod topology design across product, engineering, and growth teams`,
      `Sprint telemetry, DORA metrics instrumentation, and QA automation`,
      `Executive OKR alignment linking engineering sprints to revenue`
    ]
  },
  {
    id: `dig-cloud`,
    pillar: `digital`,
    pillarLabel: `Digital & Tech`,
    track: `Enterprise`,
    title: `Cloud Architecture`,
    desc: `Resilient multi-region cloud infrastructure, microservices migration, and zero-trust security posture.`,
    kpi: `99.99% SLA`,
    kpiLabel: `Uptime target`,
    timeline: `6–10 Weeks`,
    deliverables: [
      `Kubernetes/serverless containerization and infrastructure-as-code`,
      `FinOps cost governance reducing idle cloud spend by up to 30%`,
      `Zero-trust IAM, encrypted data lakes, and automated disaster recovery`
    ]
  },
  {
    id: `dig-iot`,
    pillar: `digital`,
    pillarLabel: `Digital & Tech`,
    track: `Enterprise`,
    title: `IoT Solutions`,
    desc: `Connected store telemetry, cold-chain monitoring, energy metering, and smart facility sensors.`,
    kpi: `Real-Time`,
    kpiLabel: `Edge telemetry`,
    timeline: `6–12 Weeks`,
    deliverables: [
      `Smart HVAC, cold-storage temperature alerts, and power analytics`,
      `In-store footfall and dwell-time sensor integration`,
      `Centralized fleet health console across hundreds of franchise locations`
    ]
  },
  {
    id: `dig-blockchain`,
    pillar: `digital`,
    pillarLabel: `Digital & Tech`,
    track: `Enterprise`,
    title: `Blockchain Solutions`,
    desc: `Tamper-evident supply-chain provenance, automated smart-contract royalty splits, and loyalty ledgers.`,
    kpi: `Immutable`,
    kpiLabel: `Audit trail`,
    timeline: `8–12 Weeks`,
    deliverables: [
      `Batch-level supply-chain traceability from factory to franchise outlet`,
      `Programmable smart-contract escrow for transparent royalty settlements`,
      `Interoperable coalition loyalty token architecture`
    ]
  },

  // Pillar 3: Performance Marketing & Growth Ecosystem (5)
  {
    id: `gro-media`,
    pillar: `growth`,
    pillarLabel: `Performance Marketing`,
    track: `Brands`,
    title: `Performance Media (PPC, SEM, Social Ads)`,
    desc: `Full-funnel paid acquisition across Search, Meta, LinkedIn, and programmatic channels tuned for CAC efficiency.`,
    kpi: `3.8x ROAS`,
    kpiLabel: `Media efficiency`,
    timeline: `2 Weeks`,
    deliverables: [
      `High-intent search & LinkedIn ABM campaigns for B2B investor acquisition`,
      `Hyper-local geo-fenced social ads driving footfall to new franchise outlets`,
      `Automated bid pacing and creative fatigue testing weekly`
    ]
  },
  {
    id: `gro-seo`,
    pillar: `growth`,
    pillarLabel: `Performance Marketing`,
    track: `Brands`,
    title: `SEO & Content Strategy`,
    desc: `Programmatic local SEO hubs, authoritative editorial engines, and schema-rich organic growth.`,
    kpi: `+145% Org.`,
    kpiLabel: `12-mo traffic`,
    timeline: `4 Weeks`,
    deliverables: [
      `City-by-city programmatic landing architecture for regional discovery`,
      `Technical Core Web Vitals optimization and structured JSON-LD schema`,
      `Executive thought-leadership content calendar built for high-intent search`
    ]
  },
  {
    id: `gro-ml`,
    pillar: `growth`,
    pillarLabel: `Performance Marketing`,
    track: `Enterprise`,
    title: `Data Science & ML Analytics`,
    desc: `Predictive LTV/CAC modeling, churn propensity scoring, and multi-touch revenue attribution.`,
    kpi: `+24% LTV`,
    kpiLabel: `Cohort precision`,
    timeline: `4–6 Weeks`,
    deliverables: [
      `Unified warehouse stitching CRM, ad platforms, and store POS data`,
      `ML lead-scoring models prioritizing highest-converting investor profiles`,
      `Cohort retention forecasting and dynamic media-mix optimization`
    ]
  },
  {
    id: `gro-leads`,
    pillar: `growth`,
    pillarLabel: `Performance Marketing`,
    track: `Brands`,
    title: `Lead Generation`,
    desc: `Predictable B2B buyer and franchise investor pipeline engineering with multi-stage verification.`,
    kpi: `SQL-Ready`,
    kpiLabel: `Verified leads`,
    timeline: `2 Weeks`,
    deliverables: [
      `Capital-verified investor intake funnels with automated OTP & KYC checks`,
      `CRM routing into regional sales desks with sub-5-minute SLA triggers`,
      `Weekly pipeline velocity & cost-per-qualified-meeting reporting`
    ]
  },
  {
    id: `gro-funnel`,
    pillar: `growth`,
    pillarLabel: `Performance Marketing`,
    track: `Brands`,
    title: `Funnel Optimization`,
    desc: `Continuous conversion rate experimentation (CRO), landing page telemetry, and automated nurture loops.`,
    kpi: `-31% Drop`,
    kpiLabel: `Funnel friction`,
    timeline: `3 Weeks`,
    deliverables: [
      `Multivariate A/B testing across onboarding forms and pricing tiers`,
      `Behavioral WhatsApp, email, and remarketing drip sequences`,
      `Session-level friction heatmaps and micro-conversion diagnostics`
    ]
  },

  // Pillar 4: Media, Influencer & Events Network (4)
  {
    id: `med-celebrity`,
    pillar: `media`,
    pillarLabel: `Media & Events`,
    track: `Brands`,
    title: `Celebrity & Film Collaborations`,
    desc: `High-impact ambassador partnerships, cinema integrations, and creator-led launch campaigns.`,
    kpi: `10M+ Reach`,
    kpiLabel: `Campaign lift`,
    timeline: `4–8 Weeks`,
    deliverables: [
      `Talent curation, contract negotiation, and usage-rights management`,
      `Co-branded digital films and store-launch appearances`,
      `Creator affiliate attribution tracking across regional markets`
    ]
  },
  {
    id: `med-expos`,
    pillar: `media`,
    pillarLabel: `Media & Events`,
    track: `Investors`,
    title: `Industry Expos`,
    desc: `Flagship multi-city business exhibitions connecting scaling brands directly with thousands of vetted investors.`,
    kpi: `15+ Cities`,
    kpiLabel: `Annual circuit`,
    timeline: `Seasonal`,
    deliverables: [
      `Turnkey pavilion design, brand showcase pods, and lead-capture QR badges`,
      `Pre-scheduled 1-on-1 speed-matching meetings with institutional investors`,
      `Complimentary member pass access for active platform subscribers`
    ]
  },
  {
    id: `med-conferences`,
    pillar: `media`,
    pillarLabel: `Media & Events`,
    track: `Enterprise`,
    title: `Strategic Conferences`,
    desc: `Invitation-only C-suite summits addressing retail innovation, cross-border expansion, and private equity.`,
    kpi: `CXO Room`,
    kpiLabel: `Decision makers`,
    timeline: `Quarterly`,
    deliverables: [
      `Keynote panels, fireside dialogues, and sector award recognition`,
      `Closed-door investor roundtables for deal origination`,
      `Post-summit executive whitepapers and media syndication`
    ]
  },
  {
    id: `med-webinars`,
    pillar: `media`,
    pillarLabel: `Media & Events`,
    track: `Investors`,
    title: `Executive Webinars`,
    desc: `Interactive live digital briefings dissecting high-ROI verticals, unit economics, and tech playbooks.`,
    kpi: `Live Q&A`,
    kpiLabel: `Weekly briefings`,
    timeline: `Weekly`,
    deliverables: [
      `Co-hosted brand discovery sessions with founder and legal panels`,
      `Interactive poll capture and instant investor qualification follow-up`,
      `On-demand replay library and downloadable sector checklists`
    ]
  }
];

const SECTORS = [
  {
    id: `retail`,
    name: `Retail`,
    badge: `Retail & Omnichannel`,
    title: `Omnichannel Retail & Specialty Formats`,
    summary: `High-margin apparel, footwear, and lifestyle formats leveraging unified POS telemetry and Tier-2 mall expansion.`,
    capex: `INR 15–50 Lakh`,
    corridors: `Tier 1 & Tier 2 Cities`
  },
  {
    id: `restaurant`,
    name: `Restaurant`,
    badge: `F&B & Cloud Kitchens`,
    title: `QSR, Specialty Cafes & Automated Kitchens`,
    summary: `Standardized supply-chain formats pairing high street visibility with delivery-aggregator performance funnels.`,
    capex: `INR 20–65 Lakh`,
    corridors: `Metro & Transit Hubs`
  },
  {
    id: `wellness`,
    name: `Wellness`,
    badge: `Wellness & Aesthetics`,
    title: `Salons, Spas & Preventive Health Studios`,
    summary: `Recurring-membership service models enhanced with automated booking UX and retention analytics.`,
    capex: `INR 25–75 Lakh`,
    corridors: `Urban Residential Clusters`
  },
  {
    id: `pharmacy`,
    name: `Pharmacy`,
    badge: `Pharmacy & Diagnostics`,
    title: `Community Pharmacy & Wellness Retail`,
    summary: `Rapid expansion beyond Tier-1 metros as hospital networks grow and consumers seek dependable neighborhood access.`,
    capex: `INR 15–40 Lakh`,
    corridors: `Tier 2 & Tier 3 Cities`
  },
  {
    id: `education`,
    name: `Education`,
    badge: `EdTech & K-12`,
    title: `Test Prep, Early Learning & Skill Centers`,
    summary: `Asset-light learning centers combining hybrid LMS delivery with hyper-local digital lead generation.`,
    capex: `INR 15–45 Lakh`,
    corridors: `Pan-India Education Hubs`
  },
  {
    id: `facility`,
    name: `Facility Management`,
    badge: `B2B Services`,
    title: `Cleaning & Commercial Facility Management`,
    summary: `Recession-resistant B2B recurring contracts delivering high ROI through IoT scheduling and SLA automation.`,
    capex: `INR 15–35 Lakh`,
    corridors: `Industrial & Tech Parks`
  },
  {
    id: `jewelry`,
    name: `Jewelry`,
    badge: `Fine & Lab-Grown`,
    title: `Modern Fine & Lightweight Jewelry`,
    summary: `High-ticket showroom formats utilizing blockchain provenance and omnichannel appointment funnels.`,
    capex: `INR 1 Cr & Above`,
    corridors: `High-Street Flagships`
  },
  {
    id: `auto`,
    name: `Auto & EV`,
    badge: `Mobility & EV`,
    title: `EV Service Bays, Detailing & Micro-Mobility`,
    summary: `Next-gen automotive aftermarket hubs powered by diagnostic IoT and fleet maintenance contracts.`,
    capex: `INR 30–80 Lakh`,
    corridors: `Highway & Urban Corridors`
  }
];

const POLICIES = {
  terms: {
    tag: `Legal Agreement`,
    title: `Terms & Conditions`,
    paragraphs: [
      `Welcome to Marque Brands. By accessing this platform, service explorer, or advisory tools, you agree to abide by these Terms & Conditions governing institutional, brand, and investor engagements.`,
      `1. Platform Scope: Marque Brands provides franchise & business expansion advisory, digital transformation consulting, performance marketing services, and executive media programs. Specific deliverables are governed by executed Statements of Work (SOW).`,
      `2. Intellectual Property: All Marque Brands UI architectures, analytical methodologies, benchmarks, and sector dossiers remain the exclusive intellectual property of Marque Brands Global Pvt. Ltd.`,
      `3. Confidentiality: Information exchanged during deal structuring, M&A screening, or cloud audits is protected under mutual non-disclosure obligations.`
    ]
  },
  privacy: {
    tag: `Data Governance`,
    title: `Privacy Policy`,
    paragraphs: [
      `Marque Brands respects executive and enterprise privacy. We collect only information voluntarily submitted through advisory forms, service briefs, and event registrations (name, work email, phone, region, and investment band).`,
      `1. Purpose of Processing: Submitted details are used strictly to assign a Key Account Manager, prepare requested feasibility dossiers, and coordinate scheduled consultations.`,
      `2. Statutory Alignment: Processing aligns with India's Digital Personal Data Protection Act (DPDPA) and applicable GDPR standards. We never sell or broker contact lists to unverified third parties.`,
      `3. Data Rights: You may request access, correction, or erasure of your advisory records at any time by writing to advisory@marquebrands.io.`
    ]
  },
  disclaimers: {
    tag: `Risk & Advisory Notice`,
    title: `Disclaimers & Risk Notice`,
    paragraphs: [
      `1. Illustrative Projections: Metrics displayed in the ROI & Performance Modeler (including projected yield, payback timelines, and CAC reductions) are illustrative benchmark models based on historical multi-pillar engagements and do not constitute guaranteed financial returns.`,
      `2. Franchise & Capital Risk: Business expansion, mergers, acquisitions, and brand licensing involve commercial risk. Prospective investors should conduct independent legal, tax, and financial due diligence prior to executing binding agreements.`,
      `3. Non-Brokerage Notice: Marque Brands acts as an integrated strategic and technical advisor; regulated securities transactions are routed solely through licensed capital partners where required.`
    ]
  },
  cookies: {
    tag: `Session & Telemetry`,
    title: `Cookie & Local State Policy`,
    paragraphs: [
      `Marque Brands uses minimal essential session state to remember your selected viewport mode (Desktop or Mobile UI), active service filters, ROI modeler parameters, and shortlisted Advisory Brief items.`,
      `1. Essential State: Required to preserve your workspace configuration across sessions within the platform container.`,
      `2. Performance Analytics: Aggregated, anonymized interaction telemetry helps refine service discoverability without tracking cross-site browsing behavior.`
    ]
  },
  security: {
    tag: `Trust & Compliance`,
    title: `Security & Compliance Notice`,
    paragraphs: [
      `1. Encryption Standards: All advisory submissions, deal-room documents, and telemetry pipelines operate over TLS 1.3 in transit and AES-256 encryption at rest.`,
      `2. Governance Controls: Engineering and advisory infrastructure follows ISO/IEC 27001 control families and SOC 2 Type II readiness practices, including role-based access control (RBAC) and continuous audit logging.`,
      `3. Vulnerability Reporting: Suspected security issues may be reported confidentially to security@marquebrands.io for immediate triage.`
    ]
  }
};

export { SERVICES, SECTORS, POLICIES };
