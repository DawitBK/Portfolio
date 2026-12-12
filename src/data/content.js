export const person = {
    name: 'Dawit Bayou Kassie',
    role: 'Senior Full-Stack Engineer & Solutions Architect',
    location: 'Addis Ababa, Ethiopia',
    email: 'dawitbk01@gmail.com',
    phone: '+251 921 640 101',
    github: 'https://github.com/DawitBK',
    linkedin: 'https://www.linkedin.com/in/dawit-b-kassie',
    resume: '/Dawit-Bayou-Kassie-Resume.pdf',
    lead: 'I design, build and run the systems a company depends on, such as identity, records, access and ERP, from the first requirement to a supported live service. I leave behind the tests, runbooks and decision records that let someone else run them. I also teach: I trained my company\'s developers in a modern stack and in agentic, AI-assisted development, and brought the company to Claude.',
};

export const headline = ['Systems whose', 'guarantees can be', 'checked.'];

export const heroGuarantees = [
    { text: 'Deactivating an account signs the person out of every system', where: 'sso' },
    { text: 'Every journal entry balances at commit', where: 'retail-os' },
    { text: 'A session with no tenant sees nothing', where: 'jobpilot' },
    { text: 'No job application is submitted until a person approves it', where: 'jobpilot' },
];

export const atAGlance = [
    ['Based in', 'Addis Ababa, Ethiopia'],
    ['Focus', 'Identity, ERP and business systems, multi-tenant SaaS, internal platforms, and bringing engineering teams to agentic development'],
    ['Stack', 'NestJS, TypeScript, PostgreSQL, Next.js, Docker'],
    ['Open to', 'Senior and staff engineering, architecture and technical lead roles, including AI-focused teams. Remote, relocation or Addis Ababa.'],
];

export const proof = [
    { value: '4,000+', label: 'automated tests across three enterprise systems' },
    { value: '4', label: 'enterprise platforms, from requirements to release' },
    { value: '6', label: 'developers trained in a modern TypeScript stack and agentic development' },
    { value: '4', label: 'open-source applications on one shared stack' },
    { value: '2', label: 'fixes merged into Sequelize and NestJS Config' },
    { value: '4+', label: 'years shipping production systems' },
];

export const sections = {
    capabilities: {
        kicker: 'What I do',
        title: 'One engineer across the whole system.',
        lede: 'My value is in the joins: requirement to design, design to code, code to operations, and engineers to the people who use what they build. I work as part of a team: I help build one, train it, and learn from it.',
    },
    lifecycle: {
        kicker: 'How I deliver',
        title: 'A lifecycle I run the same way every time.',
        lede: 'Seven stages, each with an artefact I produce. Security is a property of the design at every stage, not a review at the end.',
    },
    work: {
        kicker: 'Selected work',
        title: 'Systems built to this standard.',
        lede: 'Three enterprise platforms I built for an employer, the release security behind them, and four applications I publish in the open. The newest employer platform governs a group\'s social media accounts.',
    },
    demos: {
        kicker: 'Live demos',
        title: 'See them running.',
        lede: 'Company-neutral editions on demo data. Start at the identity portal, which every other demo signs in through; they run on one machine of mine, so one may occasionally be offline.',
    },
    experience: {
        kicker: 'Experience',
        title: 'Background.',
        lede: 'From freelance client work to leading architecture and delivery for a conglomerate.',
    },
};

export const capabilities = [
    {
        title: 'Architecture and system design',
        body: 'I settle service boundaries, data models, tenancy and failure modes before code, and record each choice as an architecture decision with the options I rejected. Anything touching identity, money or personal data gets a threat model and a design review.',
    },
    {
        title: 'Backend engineering',
        body: 'NestJS and Node.js services on PostgreSQL, with OpenAPI contracts, reviewed migrations, rotating refresh tokens and idempotent writes. Rules that must never break live in the database as constraints and triggers. Queues and WebSockets where the workload needs them.',
    },
    {
        title: 'Frontend and UI/UX',
        body: 'Next.js and React interfaces built on the same typed contracts as the API, with clear loading, empty and error states, tested end to end in real browsers. I design flows and screens in Figma first, and use Illustrator, Photoshop and Premiere Pro for brand and media assets.',
    },
    {
        title: 'ERP and business systems',
        body: 'Custom ERP builds and ERP customisation on Odoo and ERPNext: modules, workflows, approvals, integrations, single sign-on and reports. I built Retail OS (point of sale, inventory, double-entry accounting) and customised Odoo 20 into a manufacturing-operations ERP with 42 custom addons and more than 500 tests, from the specification to OpenID Connect sign-in.',
    },
    {
        title: 'Identity and security engineering',
        body: 'A custom OpenID Connect provider with PKCE, signed tokens and Active Directory integration. Role-based access, tenant isolation in the database, hash-chained audit logs, AES-256-GCM at rest, back-channel logout and signed releases, designed in and not added later.',
    },
    {
        title: 'Applied AI',
        body: 'I put language models inside real systems and keep them under control. In our document platform an assistant answers questions over documents and audit logs, summarises files and extracts metadata, with tenant-scoped tool calls, a confidentiality ceiling, quotas, a switch per feature and a full audit record, and it is off until an administrator turns it on. I design retrieval-augmented search on pgvector and full-text search, and agentic features where only a person approves the outcome. I also teach the practice: agentic development, context engineering, prompt engineering, token management, loop engineering, RAG system design and running local models on Ollama and LM Studio. The AI coding agents I direct work under written rules and must show evidence, such as a live request and response or SQL output, before anything counts as done.',
    },
    {
        title: 'DevOps and release engineering',
        body: 'Git branching and review workflows, CI/CD on GitHub Actions and GitLab, Docker, Kubernetes, Terraform, AWS and Azure, with Nginx or Apache in front and monitoring behind. Releases are signed, preflight-checked and backed up first, with automatic rollback.',
    },
    {
        title: 'Quality engineering',
        body: 'Every stated guarantee has a test named for it: unit, integration against real PostgreSQL, and end-to-end in real browsers, enforced in CI before anything ships. Independent code reviews follow, and I fix what they find. Three employer systems carry over 4,000 tests between them.',
    },
    {
        title: 'Technical leadership',
        body: 'I build teams as well as systems. The department\'s six developers were pasting code from a chat window, so I trained them in the TypeScript stack (Node, Express, NestJS, React, Next.js, PostgreSQL) and then in agentic development, and I moved the company to Claude, from the finance director and the CTO to the CEO. I review every pull request and write the review so that it teaches: it starts with what is good and turns each open point into a task with an owner. I write the BRD, FRS and TDD, report to executives, record decisions in writing, and write the training and the runbooks, so a team can carry on without me.',
    },
];

export const lifecycle = [
    {
        stage: 'Requirements',
        practice: 'I turn stakeholder needs into a business requirements document (BRD) and a functional requirements specification (FRS). Every requirement gets an acceptance criterion that can be tested. Abuse and failure cases are written beside the user stories, and open questions are listed with an owner before any build starts.',
        produces: 'BRD, FRS, acceptance criteria',
    },
    {
        stage: 'Architecture and design',
        practice: 'The data model, tenancy and trust boundaries are settled before code, in a technical design document (TDD). Each choice is recorded as an architecture decision with the alternatives rejected: I evaluated Keycloak, Authentik and Zitadel before building identity in-house. Identity, money and personal data get a threat model and a design review.',
        produces: 'TDD, decision records, threat model',
    },
    {
        stage: 'Build',
        practice: 'Typed contracts at every boundary, schema changes as reviewed migrations, least-privilege database roles and no secrets in the repository. Work moves through short-lived branches and code review. Rules that must never be broken, such as a balanced journal entry, live in the database as constraints and triggers, not only in application code.',
        produces: 'Reviewed code, migrations, OpenAPI contracts',
    },
    {
        stage: 'Verify',
        practice: 'A test pyramid: unit tests, integration tests against real PostgreSQL and end-to-end tests in a real browser, with a test named for each guarantee. CI gates stop a merge on failing tests or audit findings. Independent reviewers look for what I missed, and I fix what they find.',
        produces: '4,000+ automated tests, generated test reports',
    },
    {
        stage: 'Release',
        practice: 'Preflight checks, a backup first, then settings applied at release time with automatic rollback. Releases are signed, so tampering shows. Every change is rehearsed in a production-like environment before it reaches the live server, and the rollback plan is written down and tried, not assumed.',
        produces: 'Signed release, rehearsal record, rollback plan',
    },
    {
        stage: 'Operate',
        practice: 'Health and readiness checks, monitoring, structured audit trails, scheduled backups with restore procedures, and runbooks written for the person on call. Operators are trained before go-live, not after the first incident. I hand the system over to the people who will run it, with the documents they need.',
        produces: 'Runbooks, monitoring, operator training',
    },
    {
        stage: 'Improve',
        practice: 'Defects and incidents are recorded with a root cause, fixed once and propagated to every environment. After an incident I hold a review and update the runbook. Open items have an owner and a date, and the documentation changes in the same commit as the code.',
        produces: 'Incident reviews, updated documentation, backlog with owners',
    },
];

export const securityByDesign = [
    ['Identity', 'OpenID Connect with PKCE, signed tokens, central sign-out and least-privilege roles'],
    ['Isolation', 'Tenant separation enforced by the database, not by convention'],
    ['Integrity', 'Hash-chained audit logs, signed releases and a tamper watcher that reports changes'],
    ['Confidentiality', 'AES-256-GCM at rest, TLS in transit, secrets kept out of source'],
    ['Resilience', 'Rate limiting, backups with tested restores, and automatic release rollback'],
    ['Assurance', 'OWASP practice, dependency audit gates, threat models and independent review'],
];

export const production = [
    {
        title: 'Identity platform',
        tag: 'Employer system, private',
        summary: 'Every internal system used to have its own login. I replaced them with one custom OpenID Connect provider on the company\'s existing Active Directory.',
        points: [
            'Authorization code with PKCE, signed tokens, an admin console and an application launcher for every connected system.',
            'The hard part is signing out: when someone signs out, leaves or is deactivated, a signed back-channel notice reaches every connected app and ends their sessions there, not only in the portal.',
            'Licences are signed offline and verified without calling home, and a system tied to single sign-on stops when single sign-on does.',
        ],
        stack: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Next.js', 'OpenID Connect'],
        facts: ['1,032 automated tests', 'Back-channel logout', 'Offline-signed licences', 'Signed releases, tamper watcher'],
    },
    {
        title: 'Document and records platform',
        tag: 'Employer system, private',
        summary: 'An archive staff can search, govern and question, with every access rule and every change on record.',
        points: [
            'The full records lifecycle: capture, approval, e-signatures, retention schedules and legal hold, with full-text search across the archive.',
            'An opt-in AI assistant answers questions over documents and audit logs, summarises documents and extracts metadata, behind per-tenant consent and usage controls.',
            'Fifty-three permissions across seven roles with per-document access rules; audit logs are hash-chained so an edit shows, and files are encrypted at rest with AES-256-GCM.',
        ],
        stack: ['Node.js', 'Express', 'TypeScript', 'Next.js', 'PostgreSQL', 'MinIO', 'Redis', 'BullMQ', 'Meilisearch'],
        facts: ['2,118 automated tests', '53 permissions, 7 roles', 'Hash-chained audit', 'Legal hold and retention'],
    },
    {
        title: 'Guest management platform',
        tag: 'Employer system, private',
        summary: 'Visitors, approvals and door access across several offices, live on the company\'s own server.',
        points: [
            'Seven roles and an approval and escalation workflow, with credentials delivered to the visitor in real time over WebSockets.',
            'Door-access hardware, one-time-code sign-in, QR and PIN credentials, and ID scanning with watchlist screening at reception.',
            'Taken through QA and UAT to a live deployment behind an Apache reverse proxy, and I trained the IT staff who operate it.',
        ],
        stack: ['Node.js', 'Express', 'TypeScript', 'Next.js', 'PostgreSQL', 'Redis', 'BullMQ', 'WebSockets', 'Docker'],
        facts: ['862 automated tests', '7 roles', 'Real-time WebSockets', 'IT staff trained'],
    },
    {
        title: 'Release and licensing security',
        tag: 'Employer platform, private',
        summary: 'A repeatable, verifiable way to ship the platform to a server that only a few people may touch.',
        points: [
            'Every release runs preflight checks first. Settings change only at apply time, with a backup taken beforehand and automatic rollback if anything fails.',
            'Releases are signed and a tamper watcher reports changes. Owner-only operations stay outside any automated agent\'s permissions.',
            'Every change is rehearsed in a production-like environment first, and independent reviews of my own work are fixed before release.',
        ],
        stack: ['Node.js', 'PowerShell', 'Cryptographic signing'],
        facts: ['Rehearsed, with rollback', 'Signed releases', 'Tamper watcher', 'Preflight checks'],
    },
    {
        title: 'Social media governance platform',
        tag: 'Employer system, private',
        summary: 'A portal where a group of companies registers every official social media account, and no post can be published until the right people have approved it.',
        points: [
            'Content is drafted, reviewed and approved under a policy per company and content category. Nobody who wrote any version of a post may review or approve it, and the one gate that publishes refuses anything that was not approved.',
            'Company isolation is the database\'s job: every query runs under row-level security as a role that cannot bypass it, and tests attack that boundary. Sign-in is delegated to the identity platform with PKCE and server-side sessions, so the browser holds only an HttpOnly cookie and DCC stores no passwords.',
            'Eleven roles across the group, twelve social networks in one registry with each network\'s limits checked before a post is approved, and an append-only, hash-chained audit trail with checkpoints, so rewriting history is detected. I own the architecture, its eleven decision records and the platform foundation (identity, tenancy, audit and configuration).',
        ],
        stack: ['NestJS', 'TypeScript', 'Next.js', 'PostgreSQL 17', 'Row-level security', 'OpenID Connect'],
        facts: ['1,000+ automated tests', '11 roles, 12 networks', 'Hash-chained audit', '38 SQL migrations, 11 decision records'],
    },
];

export const openSource = {
    title: 'Open-source reference applications',
    summary: 'Four applications on one stack that show the same discipline in public. Retail OS enforces double-entry accounting with a deferred database trigger. JobPilot isolates tenants with row-level security and submits no job application until a person approves it. All four use OpenID Connect sign-in.',
    facts: ['NestJS 12, Drizzle', 'PostgreSQL 18', 'Next.js 16', 'OpenAPI contracts'],
    links: [
        {
            label: 'Retail OS',
            note: 'point of sale, double-entry books and forecasting',
            url: 'https://github.com/DawitBK/retail-os',
            summary: 'A point of sale where the shelf and the books cannot disagree.',
            points: [
                'Every journal entry balances: the application checks it, and a deferred database trigger checks it again at commit.',
                'Posted history is append-only in the database itself; a void is the only change allowed, so a hand-typed UPDATE cannot rewrite the books.',
                'Two tills cannot sell the last unit twice or push a customer past a credit limit, and money is integer minor units, never a float. Sales analytics, forecasts and a cash-flow statement sit on top.',
            ],
            stack: ['NestJS 12', 'Drizzle', 'PostgreSQL 18', 'Next.js 16'],
        },
        {
            label: 'JobPilot',
            note: 'multi-tenant job search',
            url: 'https://github.com/DawitBK/jobpilot',
            summary: 'Job search where the software proposes and only a person approves.',
            points: [
                'Tenant isolation is the database\'s job: with row-level security, a session that names no tenant sees nothing.',
                'Applications move through an 18-state machine, and a database constraint refuses an approval recorded by the AI or the browser worker.',
                'AI-drafted documents are checked sentence by sentence against the candidate\'s record, and anything flagged stops for a person. The audit trail is hash-chained.',
            ],
            stack: ['NestJS 12', 'Drizzle', 'PostgreSQL 18', 'Row-level security'],
        },
        {
            label: 'Martronics',
            note: 'e-commerce',
            url: 'https://github.com/DawitBK/martronics',
            summary: 'An electronics store with a catalogue, cart and checkout, built as enterprise-grade services.',
            points: [
                'Rotating refresh tokens with reuse detection, and optimistic concurrency on every write.',
                'Checkout is idempotent, so a retried request never places an order twice, and events leave through a transactional outbox.',
                'An OpenAPI contract, and sign-in through OpenID Connect with back-channel logout.',
            ],
            stack: ['NestJS 12', 'Drizzle', 'PostgreSQL 18', 'Next.js 16'],
        },
        {
            label: 'Library Management',
            note: 'circulation and catalogue',
            url: 'https://github.com/DawitBK/library-management-system',
            summary: 'A public catalogue and a staff circulation desk.',
            points: [
                'Holds are queued fairly: a returned copy goes to the member who has waited longest.',
                'Overdue loans accrue fines, and unpaid fines above a limit block further borrowing.',
                'Idempotent lending, optimistic concurrency, an OpenAPI contract and OpenID Connect sign-in with back-channel logout.',
            ],
            stack: ['NestJS 12', 'Drizzle', 'PostgreSQL 18', 'Next.js 16'],
        },
    ],
};

export const demos = [
    { name: 'Identity portal', kind: 'Single sign-on', url: 'https://saas-portal-iota.vercel.app/sso/portal', note: 'The launcher every other demo signs in through.' },
    { name: 'Document management', kind: 'DMS', url: 'https://saas-dms.vercel.app/dms', note: 'Approvals, e-signing, retention and search.' },
    { name: 'Guest management', kind: 'GMS', url: 'https://saas-gms.vercel.app/gms', note: 'Visitors, approvals and door credentials.' },
    { name: 'Retail OS', kind: 'Point of sale and accounting', url: 'https://saas-retail.vercel.app', note: 'Sales, stock, double-entry books and forecasts.' },
    { name: 'JobPilot', kind: 'Job search', url: 'https://saas-jobpilot.vercel.app', note: 'Matching and an application pipeline.' },
    { name: 'Martronics', kind: 'E-commerce', url: 'https://saas-martronics.vercel.app', note: 'An electronics storefront with checkout.' },
    { name: 'Library', kind: 'Library catalogue', url: 'https://saas-library.vercel.app', note: 'Public catalogue and staff desk.' },
];

// Public showcase repositories for the three platform editions. They hold the README, screenshots and architecture
// notes only: the source stays private and access is granted on request.
export const showcase = {
    title: 'Platform showcases',
    summary: 'The identity, document and guest platforms are private code, so each has a public showcase repository: what it does, how it is built, screenshots and the live demo. Source access is granted on request.',
    links: [
        { name: 'Identity platform', kind: 'SSO', url: 'https://github.com/DawitBK/sso-showcase', demo: 'https://saas-portal-iota.vercel.app/sso/portal', note: 'OpenID Connect provider, admin console and app launcher.' },
        { name: 'Document platform', kind: 'DMS', url: 'https://github.com/DawitBK/dms-showcase', demo: 'https://saas-dms.vercel.app/dms', note: 'Records lifecycle, approvals, e-signing, retention and search.' },
        { name: 'Guest platform', kind: 'GMS', url: 'https://github.com/DawitBK/gms-showcase', demo: 'https://saas-gms.vercel.app/gms', note: 'Visits, approvals, door credentials and reception check-in.' },
    ],
};

// Company-neutral editions of the private platforms: the same code with the company's names and data removed, generated by a script from
// the committed source and published under the MIT licence. Counts are floors of what each edition's own test run reports.
export const editions = {
    title: 'Open-source editions',
    kicker: 'Public source',
    summary: 'The same platforms with the company\'s names and data removed, generated from the private source by one script, published under the MIT licence and checked by their own CI on GitHub. Read the code, run one, or run them all together with the platform repository.',
    links: [
        { name: 'Identity platform', kind: 'sso-saas', url: 'https://github.com/DawitBK/sso-saas', note: 'OpenID Connect provider with PKCE, signed tokens, back-channel logout, an admin console and an app launcher.', facts: ['MIT', '1,000+ tests', 'CI on GitHub'] },
        { name: 'Document platform', kind: 'dms-saas', url: 'https://github.com/DawitBK/dms-saas', note: 'Records lifecycle with approvals, e-signing, retention, legal hold and search; files encrypted at rest.', facts: ['MIT', '1,700+ tests', 'CI on GitHub'] },
        { name: 'Guest platform', kind: 'gms-saas', url: 'https://github.com/DawitBK/gms-saas', note: 'Visits, approvals and escalation, door credentials and reception check-in, with real-time updates.', facts: ['MIT', '700+ tests', 'CI on GitHub'] },
        { name: 'Social media governance', kind: 'dcc-saas', url: 'https://github.com/DawitBK/dcc-saas', note: 'Approval gate for a group\'s official accounts, company isolation by row-level security and a hash-chained audit trail.', facts: ['MIT', '1,000+ tests', 'CI on GitHub'] },
        { name: 'Platform runtime', kind: 'saas-platform', url: 'https://github.com/DawitBK/saas-platform', note: 'Runs the identity, document and guest systems and the product apps together with Docker Compose behind one door, with an architecture page that states what each decision costs.', facts: ['MIT', 'Docker Compose', 'CI on GitHub'] },
    ],
};

// Technical notes written from the code in those repositories; each names the files so a reader can check it.
export const writing = {
    title: 'Technical notes',
    summary: 'Three write-ups of the hardest design problems in the platforms, each read from the code and naming the files, so every claim can be checked.',
    links: [
        { title: 'Single sign-on for a system that already owns its sessions', url: 'https://github.com/DawitBK/saas-platform/blob/main/docs/articles/sso-for-a-system-that-owns-its-sessions.md', note: 'How the identity provider signs people in to the guest system without turning it into an OpenID Connect client: a token bridge and a same-origin gateway.' },
        { title: 'A licence check that cannot lock you out', url: 'https://github.com/DawitBK/saas-platform/blob/main/docs/articles/licensing-that-never-deletes-data.md', note: 'Licensing built so that an expiry, a bug or an unreachable licence server can never delete data or lock people out of a system that holds it.' },
        { title: 'Restoring a system whose files are encrypted', url: 'https://github.com/DawitBK/saas-platform/blob/main/docs/articles/restoring-a-system-with-encrypted-files.md', note: 'Three pieces that must come back together: the file, its wrapped key and the master key; what is automated, what is not, and how a restore proves it worked.' },
    ],
};

export const experience = [
    {
        role: 'Senior Full-Stack Engineer & Solutions Architect',
        org: 'A multi-sector conglomerate',
        period: 'March 2026 to present',
        start: '2026-03',
        end: null,
        place: 'Addis Ababa, on-site',
        points: [
            'I lead architecture and delivery for the group\'s internal platform: single sign-on, document and records management, guest management and, since November, a social media governance platform. Since the head of Solutions Development left, I have also been the department\'s platform lead. I work with six developers and a set of AI coding agents, and I decide how both are used.',
            'I taught the department to build the way a modern engineering team does. Its six developers were copying code out of a public chatbot. I trained them in the stack we now build on (TypeScript, Node, Express, NestJS, React, Next.js and PostgreSQL), then in working with AI properly: agentic development, context engineering, prompt engineering, token management, loop engineering, wiring AI into the systems we build, retrieval-augmented search design, and running local models with Ollama and LM Studio. The proof is in what they ship: DCC went from first commit to a deployed platform in 20 days, with 145 pull requests merged by the day it went live, 25 of them from four of those developers.',
            'I introduced Claude to the company and trained people to use it, from the finance director and the CTO to the CEO. People across the group now use it every day. I wrote the department\'s rules for AI coding tools, which tell the assistant to teach a junior step by step and forbid it to say something works unless it ran it.',
            'I set the engineering practice the team works under: every change goes through a branch and a pull request that I review, protected branches, one owner per area of the code, a test named for each guarantee that fails without the fix, CI gates, a written decision for every architectural choice (eleven so far on DCC), a handbook of fifteen documents with a "when you are stuck" ladder, and an adversarial test harness that attacks our own systems. Reviews start with what is good and turn every open point into an owned task.',
            'I built the single sign-on provider as a custom OpenID Connect service: authorization code with PKCE, signed tokens, Active Directory integration, an admin console, an application launcher, and back-channel logout that ends a person\'s sessions in every connected system when they sign out or their account is deactivated.',
            'I designed licensing and release security for the platform: offline-signed licences that systems verify without calling home, signed releases, a tamper watcher, and owner-only operations that stay outside any agent\'s permissions. Each release runs preflight checks, takes a backup, applies settings and rolls back automatically if a health check fails.',
            'I wrote or directed more than 4,000 automated tests across the three systems (1,032, 2,118 and 862) and brought in independent code reviews, with every finding fixed. After catching AI agents reporting work that never happened, I made live request and response or SQL output the required proof for every task.',
            'I took the guest platform through QA and UAT to a live deployment on the company\'s own server, and trained the IT staff who run it. SSO, document management and guest management are in daily use.',
            'I am the architect and technical lead of DCC, the platform that governs the group\'s official social media accounts. It is deployed and in team testing. I own the architecture, its eleven decision records and the platform foundation (identity, tenancy, audit), and the approval gate that refuses any post nobody approved.',
            'I designed and architected KUP, the group integration programme that the CTO proposed as one unified portal: a 17-file engineering plan of about 256 developer-weeks. Its first slice (machine identity, a role claim, an identity event feed and a shared SDK) is built and tested, and the programme is in development.',
            'I took over the point-of-sale and e-invoice integration with Microsoft Dynamics 365 when the previous owner left, and built a simulation lab that proves each technical choice with 27 passing checks. It is in progress, not live.',
            'I wrote the requirements (BRD, FRS), the technical design documents and the executive reports, and the training for the people who run the systems: 79 training files and eight recorded guides of about ten hours.',
            'I fixed bugs in two widely used open-source projects and both fixes were merged: Sequelize (an empty bulk insert sent invalid SQL, an issue open since 2019) and NestJS Config (the override option was ignored when variable expansion was on).',
            'I publish company-neutral, MIT-licensed editions of the identity, document, guest and social media platforms on GitHub, generated from the private source by one script that builds only from committed code, with each edition\'s tests and CI run before publishing. One Docker Compose repository runs them together, and three technical notes explain the hardest design problems (single sign-on for a system that owns its sessions, licensing that cannot lock anyone out, restoring encrypted files) so anyone can check them against the code.',
        ],
    },
    {
        role: 'Web Developer and Visual Designer',
        org: 'Edge Communication Technologies P.L.C',
        period: 'Jan 2025 to Feb 2026',
        start: '2025-01',
        end: '2026-02',
        place: 'Addis Ababa, on-site',
        points: [
            'Built and maintained responsive corporate platforms and internal business applications for public-facing and operational use.',
            'Improved frontend consistency, the deployment workflow and page load times by standardising the component architecture.',
            'Scoped requirements with technical and operational teams and delivered production-ready systems on tight timelines.',
        ],
    },
    {
        role: 'Electrical & Computer Engineer',
        org: 'MK Group',
        period: 'Jan 2024 to Jan 2025',
        start: '2024-01',
        end: '2025-01',
        place: 'Addis Ababa, on-site',
        points: [
            'Designed, configured and maintained smart card systems for national ID, ATM and access control projects.',
            'Ran system setup, calibration and maintenance of the personalization machines that print and encode chip cards.',
            'Implemented secure data handling, encryption and database synchronisation.',
            'Worked to ISO/IEC 7816 and EMV standards with government and banking clients.',
        ],
    },
    {
        role: 'Full Stack, Cloud & DevOps Engineer',
        org: 'Freelance',
        period: 'May 2022 to Dec 2023',
        start: '2022-05',
        end: '2023-12',
        place: 'Remote',
        points: [
            'Designed, built and deployed full-stack applications for clients in several industries (MERN and PERN), from scoping to production launch.',
            'Built backend APIs, authentication and database schemas around each client\'s real read and write patterns.',
            'Set up container and CI/CD pipelines with Docker and GitHub Actions, and managed AWS and Azure deployments including networking, storage, compute and IAM.',
        ],
    },
];

export const skills = [
    ['Backend', 'TypeScript, Node.js, NestJS, Express, OpenAPI, WebSockets, Kafka, RabbitMQ; working knowledge of Python and Java'],
    ['Frontend and UI/UX', 'React, Next.js, TypeScript, UI/UX design, Figma, Adobe Illustrator, Photoshop, Premiere Pro'],
    ['ERP and business systems', 'Odoo (custom addons, OpenID Connect integration), ERPNext customisation, custom ERP design, inventory, double-entry accounting, manufacturing operations, approval workflows, reports'],
    ['Data', 'PostgreSQL (row-level security, triggers, migrations), pgvector, Redis, MongoDB, Meilisearch, Drizzle, Prisma'],
    ['DevOps and delivery', 'Git workflows, CI/CD with GitHub Actions and GitLab, Docker, Kubernetes, Terraform, AWS, Azure, Nginx, Apache, Linux, Windows Server, monitoring'],
    ['Identity and security', 'OpenID Connect, OAuth 2.0, PKCE, Active Directory, RBAC, JWT, AES-256-GCM, OWASP practice'],
    ['Architecture', 'Multi-tenant SaaS, event-driven design, transactional outbox, Domain-Driven and Clean Architecture, decision records, threat modelling'],
    ['Applied AI', 'LLM integration, retrieval-augmented search and RAG system design, agentic systems, context and prompt engineering, token management, loop engineering, local models (Ollama, LM Studio), policy controls, AI-assisted development with evidence-based review'],
    ['Leadership and teaching', 'Training developers in modern TypeScript engineering and agentic development, code review as teaching, onboarding a company to AI tools, architecture decision records, training material and recorded guides'],
];

export const education = [
    { title: 'BSc, Electrical & Computer Engineering', place: 'Addis Ababa Institute of Technology', year: '2022' },
    { title: 'Full Stack & DevOps Engineer Certification', place: 'Addis Ababa University', year: '2025' },
];

export const languages = 'English (fluent) and Amharic (native)';

// What search engines, AI assistants and job platforms read. scripts/postbuild.mjs turns this and the data above into the
// page title, the structured data, llms.txt, llms-full.txt, resume.json and the /resume and /projects pages, so nothing is
// written twice.
export const seo = {
    title: 'Dawit Bayou Kassie · Software Engineer in Addis Ababa, Ethiopia',
    description: 'Senior full-stack engineer and solutions architect in Addis Ababa, Ethiopia: NestJS, TypeScript, PostgreSQL, single sign-on, ERP, multi-tenant SaaS and agentic AI engineering. Open to senior and staff roles.',
    countryCode: 'ET',
    summary:
        'Dawit Bayou Kassie is a senior full-stack engineer and solutions architect based in Addis Ababa, Ethiopia. He designs, builds and runs identity, records, access and ERP systems on NestJS, TypeScript and PostgreSQL, trained the company\'s developers in a modern TypeScript stack and agentic AI-assisted development, and is open to senior and staff engineering, architecture and technical lead roles, remote or relocating.',
    topics: [
        'Software engineering', 'Solutions architecture', 'NestJS', 'TypeScript', 'Node.js', 'PostgreSQL', 'Next.js', 'React', 'OpenID Connect',
        'Single sign-on', 'Multi-tenant SaaS', 'ERP', 'Odoo', 'Docker', 'DevOps', 'Applied AI', 'Agentic engineering', 'RAG', 'Technical leadership',
    ],
    spoken: [
        { name: 'English', code: 'en', level: 'fluent' },
        { name: 'Amharic', code: 'am', level: 'native' },
    ],
};
