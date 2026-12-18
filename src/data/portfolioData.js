import resumePdf from '../assets/Bharathi_Resume.pdf';
import shotCodeAtlas from '../assets/code-atlas.webp';
import shotOrchestra from '../assets/orchestra.webp';
import shotApiLab from '../assets/api-rel-lab.webp';

export const portfolioData = {
  hero: {
    greeting: 'Backend & AI systems',
    name: 'BHARATHI',
    fullName: 'Bharathi Senthilkumar',
    title: 'Backend & AI Systems Engineer',
    summary:
      'Final-year engineer who builds AI agents, RAG systems and the backend that keeps them reliable, with Python, FastAPI, PostgreSQL and Redis. Currently an AI/ML intern at ERNET India, with 3 live projects and an IEEE paper.',
    location: 'Chennai, India',
    availability: 'Open to SDE / Backend / AI roles · Graduating 2027',
    buttons: {
      primary: { label: 'View work', href: '#projects' },
      resume: {
        label: 'Résumé',
        href: resumePdf,
        download: 'Bharathi_Resume.pdf',
      },
    },
    // Mono metadata strip under the name
    stats: [
      { value: '1,600+', label: 'DSA problems solved' },
      { value: '3', label: 'Live projects shipped' },
      { value: '8.9', label: 'CGPA / 10' },
      { value: '1', label: 'IEEE publication' },
    ],
  },

  about: {
    title: { prefix: 'About', highlight: 'Me' },
    name: 'BHARATHI',
    quickFacts: {
      cgpa: '8.9',
      college: 'Chennai Institute of Technology',
      degree: 'B.E. Electronics and Communication Engineering',
      department: 'Electronics and Communication Engineering',
      batch: '2023-2027',
      location: 'Chennai, India',
      currentInterest:
        'Agentic AI systems, retrieval infrastructure, and backend platform engineering',
    },
    image: { src: '/profile.webp', alt: 'Bharathi S', width: 548, height: 685 },
    paragraphs: [
      'I am a final-year B.E. Electronics and Communication Engineering student at Chennai Institute of Technology (2023-2027), graduating with a CGPA of 8.9.',
      'My work sits where backend engineering meets applied AI: hybrid retrieval pipelines, agentic execution with replayable run records, and the unglamorous parts that decide whether a system holds - quota ceilings, fallback paths, rate limiting, and evaluation harnesses that run in CI.',
      'I have shipped three production systems on FastAPI, Next.js, PostgreSQL and Redis, published a review of Cloud-DevOps orchestration at IEEE ICSSS 2025, and solved over 1,600 data structures and algorithms problems along the way.',
    ],
  },

  skills: {
    // Rows shown on the page. `groups` below mirrors the résumé line for line
    // and feeds BharathiGPT.
    display: [
      { id: 'languages', label: 'Languages', items: ['Python', 'TypeScript', 'SQL', 'JavaScript', 'C'] },
      { id: 'ai', label: 'AI Engineering', items: ['RAG', 'AI agents', 'Multi-agent workflows', 'Tool calling', 'Prompt & context engineering', 'LLM evaluation', 'MCP'] },
      { id: 'ai-stack', label: 'AI Stack', items: ['LangGraph', 'OpenAI', 'Gemini', 'Groq', 'Ollama', 'Qdrant', 'pgvector'] },
      { id: 'backend', label: 'Backend & Data', items: ['FastAPI', 'REST APIs', 'PostgreSQL', 'Redis', 'Pydantic', 'SQLAlchemy'] },
      { id: 'frontend', label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { id: 'cloud', label: 'Cloud & DevOps', items: ['Docker', 'GitHub Actions (CI/CD)', 'Google Cloud Platform', 'Vercel', 'Cloudflare Workers', 'Render'] },
    ],
    groups: [
      { id: 'languages', label: 'Languages', items: ['Python', 'TypeScript', 'SQL', 'JavaScript', 'C'] },
      {
        id: 'ai',
        label: 'AI Engineering',
        items: [
          'RAG', 'AI agents', 'multi-agent workflows', 'tool/function calling', 'prompt & context engineering',
          'structured outputs', 'MCP', 'LLM evaluation (LLM-as-judge, recall@k, MRR)', 'prompt-injection mitigation',
          'token/cost tracing',
        ],
      },
      {
        id: 'ai-stack',
        label: 'AI Stack',
        items: [
          'LangGraph', 'OpenAI', 'Gemini', 'Groq', 'Ollama', 'embeddings', 'vector databases (Qdrant, pgvector)',
          'hybrid search (BM25, RRF)',
        ],
      },
      {
        id: 'backend',
        label: 'Backend & Data',
        items: ['FastAPI', 'REST APIs', 'PostgreSQL', 'async Python', 'Pydantic', 'Redis', 'SQLAlchemy', 'JWT/OAuth', 'SSE', 'Prisma'],
      },
      { id: 'frontend', label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      {
        id: 'cloud',
        label: 'Cloud & DevOps',
        items: ['Docker', 'GitHub Actions (CI/CD)', 'Google Cloud Platform', 'Vercel', 'Cloudflare Workers', 'Render'],
      },
      { id: 'tools', label: 'Developer Tools', items: ['Git', 'pytest', 'Playwright', 'Vitest', 'Claude Code', 'Cursor'] },
      {
        id: 'fundamentals',
        label: 'CS Fundamentals',
        items: ['Data Structures & Algorithms', 'System Design', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
      },
    ],
  },

  projects: [
    {
      id: 'codeatlas',
      shot: { src: shotCodeAtlas, alt: 'CodeAtlas landing page: an input for a GitHub repository URL above example repositories to map.' },
      index: '01',
      title: 'CodeAtlas',
      tagline: 'AI code intelligence that reasons over an entire repository',
      pitch: 'Paste a GitHub repo and ask questions about its code - it answers with the exact file and line.',
      year: '2026',
      description:
        'A RAG system that answers questions about a whole GitHub repository rather than a single pasted file. It splits code into whole functions with tree-sitter across 12 languages, combines semantic and keyword search, and answers with cited file and line references.',
      highlights: [
        'Splits code into whole functions with tree-sitter (12 languages) and combines semantic and keyword (BM25) search through Reciprocal Rank Fusion; answers cite file and line.',
        'Raised retrieval accuracy (recall@5) from 67.3% to 98.1% (mean reciprocal rank 0.824) on a 52-question benchmark run in CI, while cutting prompt tokens 95-98% vs sending the whole repo.',
        'Tested and rejected a reranker that lowered accuracy and added 2.3s.',
        'Cut re-index time from 7.9s to 0.4s by re-indexing only changed files.',
        'Automatic Groq-to-Gemini failover, a Redis usage quota that fails safely, and an MCP server so Claude and Cursor can query it; 341 automated tests.',
      ],
      metrics: [
        { value: '98.1%', label: 'Retrieval accuracy, from 67.3%' },
        { value: '0.4s', label: 'Re-index, from 7.9s' },
        { value: '341', label: 'Automated tests' },
      ],
      tech: ['Next.js', 'FastAPI', 'Qdrant', 'Redis', 'PostgreSQL', 'Tree-sitter'],
      tags: ['Agentic AI', 'Retrieval', 'Backend'],
      github: 'https://github.com/BharathiSen/codeatlas',
      demo: 'https://codeatlas-webapp.vercel.app/',
      architecture: {
        architectureFlow:
          'GitHub repo → tree-sitter parse → whole-function chunks → semantic + keyword (BM25) index → Reciprocal Rank Fusion → cited answer with file/line references.',
        backendFlow:
          'FastAPI orchestrates parsing, chunking and retrieval. SHA comparison per file skips unchanged content on re-index. A fail-closed Redis quota gates every model call so spend cannot run away.',
        databaseInteractions:
          'Qdrant holds dense vectors for semantic search; Redis stores per-file SHA state and the quota ledger. On vector-store failure the system falls back to whole-repository context rather than returning nothing.',
        deploymentNotes:
          'Next.js frontend and FastAPI backend deploy independently. A 52-question labelled recall@k and MRR benchmark runs in CI, so retrieval quality regressions surface before merge.',
      },
    },
    {
      id: 'orchestra',
      shot: { src: shotOrchestra, alt: 'Orchestra interface showing an agent run with its per-step execution record.' },
      index: '02',
      title: 'Orchestra',
      tagline: 'Agentic AI platform where every run is a replayable record',
      pitch: 'A chat platform where AI agents use tools and documents - and every run can be replayed step by step with its cost and latency.',
      year: '2026',
      description:
        'An agentic AI platform with two LangGraph workflows - a tool-calling agent and a planner-researcher-writer-reviewer multi-agent team - where every run is a replayable trace with per-step latency, tokens and cost.',
      highlights: [
        'Two LangGraph workflows (a tool-calling agent and a planner-researcher-writer-reviewer multi-agent team); every run is a replayable trace with per-step latency, tokens and cost.',
        'Routing skips two LLM calls on simple questions.',
        'Document Q&A (RAG) on pgvector with source citations for every answer, short- and long-term memory (Redis + PostgreSQL), and live token streaming.',
        'LLM-as-judge evaluation pipeline (20-question golden set, version-tracked prompts) that showed a prompt change gave no real quality gain.',
        '162 backend tests on real PostgreSQL and Redis in CI; JWT auth and three-axis rate limiting.',
      ],
      metrics: [
        { value: '0.4-0.9s', label: 'Chat response time' },
        { value: '2.3s', label: 'Warm RAG response time' },
        { value: '162', label: 'Backend tests in CI' },
      ],
      tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'pgvector', 'Redis', 'LangGraph'],
      tags: ['Agentic AI', 'Retrieval', 'Backend', 'Cloud'],
      github: 'https://github.com/BharathiSen/Orchestra',
      demo: 'https://orchestra.bharathis-ece2023.workers.dev/',
      architecture: {
        architectureFlow:
          'Request → router (direct answer / tool-calling agent / multi-agent team) → LangGraph workflow → token stream to client, with every step written to a replayable trace.',
        backendFlow:
          'FastAPI handles JWT auth and three-axis rate limiting before dispatch. Each step appends to the run log with its own cost and latency, which makes any run replayable after the fact.',
        databaseInteractions:
          'PostgreSQL with pgvector stores embeddings and long-term memory; Redis carries short-term conversational memory. Every answer shows the document sources it was grounded in.',
        deploymentNotes:
          'Deployed on Cloudflare Workers with a FastAPI backend. Chat responds in 0.4-0.9s and warm RAG in 2.3s; 162 backend tests run on real PostgreSQL and Redis in CI.',
      },
    },
    {
      id: 'api-reliability-lab',
      shot: { src: shotApiLab, alt: 'API Reliability Lab dashboard showing a load-test run with latency percentiles.' },
      index: '03',
      title: 'API Reliability Lab',
      tagline: 'Full-stack SaaS that load-tests public APIs and scores their risk',
      pitch: 'Enter any public API URL - it fires concurrent requests, measures how fast and reliable it is, and explains the risk.',
      year: '2026',
      description:
        'A full-stack SaaS that load-tests public APIs with 1-20 concurrent requests, streams live progress, reports p50/p95 latency and error rate, runs scheduled uptime monitors, and explains the risk with an LLM.',
      highlights: [
        'Load-tests public APIs with 1-20 concurrent requests, streams live progress, and reports p50/p95 latency and error rate.',
        'Scheduled uptime monitors (7-day history) with a lock that prevents overlapping runs.',
        'Schema-validated (Zod) LLM risk verdicts with a rule-based fallback, measured against deterministic rules using Cohen\'s kappa and a confusion matrix - reported as agreement, not accuracy.',
        'SSRF protection, hashed (SHA-256) API keys, and rate limiting that admitted exactly 10 of 50 burst requests.',
        '43 Vitest unit and 7 Playwright end-to-end tests in CI.',
      ],
      metrics: [
        { value: 'p50/p95', label: 'Latency per run' },
        { value: '43 + 7', label: 'Unit + end-to-end tests in CI' },
        { value: '1-20', label: 'Concurrent requests per test' },
      ],
      tech: ['Next.js', 'PostgreSQL', 'Prisma', 'Redis', 'Groq/OpenAI'],
      tags: ['SaaS', 'Backend', 'Cloud'],
      github: 'https://github.com/BharathiSen/Api-reliability-lab',
      demo: 'https://apireliabilitylab.vercel.app/',
      architecture: {
        architectureFlow:
          'Target URL → SSRF-safe validation → concurrent request runner (1-20) → live SSE progress → p50/p95 + error-rate aggregation → AI risk score.',
        backendFlow:
          'Next.js API routes drive the run loop and stream progress. Risk verdicts come from an LLM (Groq/OpenAI) with Zod-validated structured outputs, and a rule-based engine takes over when no LLM key is configured.',
        databaseInteractions:
          'PostgreSQL via Prisma persists runs and per-run metrics; Redis backs tiered rate limiting. API keys are stored SHA-256 hashed, never in plaintext.',
        deploymentNotes:
          'Deployed on Vercel. 43 Vitest unit tests and 7 Playwright end-to-end tests run in CI on every push.',
      },
    },
    {
      id: 'verifix',
      index: '04',
      title: 'VeriFix',
      tagline: 'Verification-gated LLM agent for network fault repair',
      pitch: 'An AI agent proposes how to fix a broken network - and an independent safety gate re-tests the network before anything changes.',
      year: '2026',
      description:
        'Built during my AI/ML internship at ERNET India. An LLM reads live network telemetry and proposes a fix (reroute, hold, or escalate to an engineer). It never touches the network: an independent gate runs its own tests before allowing it, a controller re-checks that nothing changed, and failed fixes roll back.',
      highlights: [
        'An LLM proposes one fix from live telemetry; it never changes the network itself.',
        'An independent verification gate re-tests the network with its own probes and checks the agent\'s predictions before allowing a fix.',
        'A controller re-checks the network state just before executing, verifies the fault is gone, and rolls back fixes that fail.',
        'Emulated test network (Mininet, 3 topologies), fault-injection scenarios, and an evaluation pipeline that switches each safety layer off in turn.',
        'On unseen faults, unsafe fixes dropped from 9% with the agent alone to 0% with the gate.',
      ],
      metrics: [
        { value: '9% → 0%', label: 'Unsafe fixes on unseen faults' },
        { value: '3', label: 'Network topologies tested' },
        { value: '3', label: 'Safety layers compared' },
      ],
      tech: ['Python', 'Claude API', 'Mininet', 'Linux networking'],
      tags: ['Agentic AI', 'Backend'],
      github: 'https://github.com/BharathiSen/verification-gateway',
      demo: null,
      architecture: {
        architectureFlow:
          'Fault in the network → telemetry snapshot → LLM proposes a fix with predicted test results → gate runs its own tests (ALLOW / BLOCK / ESCALATE) → controller re-checks state, executes, post-checks, rolls back on failure.',
        backendFlow:
          'Each component is separated by design: the agent only proposes, the gate only measures and decides, and the controller is the only code that changes routes.',
        databaseInteractions:
          'Every run is logged as a JSON record (snapshot, proposal, gate tests, controller result) and summarised as one CSV row, so each result can be traced back.',
        deploymentNotes:
          'Runs on an emulated Mininet network in WSL. Three modes (no gate, gate only, gate + re-check) show which safety layer prevents which failure, and what safety costs.',
      },
    },
  ],

  ask: {
    index: '05 / Ask',
    title: 'Still have questions?',
    intro:
      'You have seen the work. BharathiGPT is grounded in the same material - the projects, their architecture, the résumé and the publication. It answers from that, and says so when it does not know.',
    // The first three appear under the closing call to action.
    starters: [
      'Is she a fit for a backend role?',
      'Which project best demonstrates backend depth?',
      'How does the hybrid retrieval in CodeAtlas work?',
      'What happens when the vector store fails?',
      'Why is every Orchestra run replayable?',
      'What did she build at the Meteorological Department?',
    ],
  },

  publications: [
    {
      title:
        'A Literature Review on Cloud-DevOps Synergy for Scalable and Reliable Machine Learning Lifecycle Management',
      venue: 'IEEE ICSSS 2025',
      year: '2025',
      href: 'https://ieeexplore.ieee.org/document/11346190',
      description:
        'Proposed the Adaptive Cloud-DevOps Orchestration Framework (ACDOF), reviewing MLOps, Cloud and DevOps architectures to identify scalability, reliability and sustainability gaps in production ML systems.',
    },
  ],

  writing: [
    {
      title: 'Medium',
      subtitle: 'Engineering notes and build write-ups.',
      description:
        'Short-form posts on retrieval design, agent execution models, and the decisions behind the systems above - written while building them rather than after the fact.',
      href: 'https://medium.com/@bharathisenthilkumar28',
      cta: 'Read on Medium',
    },
    {
      title: 'GitHub',
      subtitle: 'Source for everything listed here.',
      description:
        'Every project above is public: the tree-sitter chunking, the Reciprocal Rank Fusion retrieval, the LangGraph pipelines, and the evaluation harnesses that run in CI.',
      href: 'https://github.com/BharathiSen/',
      cta: 'Browse repositories',
    },
  ],

  experience: [
    {
      year: 'Aug 2026 - Present',
      role: 'AI/ML Intern',
      summary: 'Verification-gated LLM agent (VeriFix) for safe network fault repair.',
      org: 'ERNET India',
      unit: 'Chennai',
      title: 'AI/ML Intern - ERNET India, Chennai (Aug 2026 - Present)',
      description:
        'Designing and developing VeriFix, a verification-gated LLM agent that diagnoses network faults from live telemetry and proposes a fix, with an independent safety gate that re-tests the network before any change.',
      highlights: [
        'Designed and developed VeriFix, a verification-gated LLM agent that diagnoses network faults from live telemetry and proposes a fix (reroute, hold, or escalate to an engineer); an independent safety gate re-tests the network before any change, and failed fixes roll back.',
        'Built the emulated test network (Mininet, 3 topologies), fault-injection scenarios, and evaluation pipeline; on unseen faults, unsafe fixes dropped from 9% with the agent alone to 0% with the gate.',
      ],
      stack: ['Python', 'LLM agents', 'Mininet', 'Network emulation'],
    },
    {
      year: 'Nov - Dec 2024',
      role: 'Software Development Intern',
      summary: 'Radar beam-blockage analysis to evaluate a proposed Doppler weather radar relocation.',
      org: 'India Meteorological Department',
      unit: 'RMC Chennai - Doppler Weather Radar',
      title: 'Software Development Intern - India Meteorological Department, RMC Chennai (Doppler Weather Radar)',
      description:
        'Built a Python geospatial analysis tool that simulates how surrounding terrain blocks the Doppler weather radar beam, and used it to evaluate a proposed relocation of the radar.',
      highlights: [
        'Built a Python geospatial analysis tool (wradlib, GDAL, QGIS) that simulates how surrounding terrain blocks the Doppler weather radar beam, using 30 m satellite terrain data across a 250 km radius.',
        'Evaluated a proposed relocation of the radar; the analysis showed higher beam blockage from nearby hills at the new site and supported keeping the radar at its current location.',
      ],
      stack: ['Python', 'wradlib', 'GDAL', 'QGIS'],
    },
  ],

  education: {
    school: 'Chennai Institute of Technology',
    location: 'Chennai, India',
    degree: 'B.E. Electronics and Communication Engineering',
    cgpa: '8.9/10',
    period: '2023 - 2027',
  },

  certifications: [
    'Google Cloud Certified: Cloud Digital Leader',
    'Google Cloud Learning Paths: Cloud Engineering & Generative AI',
    'SQL Programming (SkillRack, Coursera)',
    'CISCO: Programming in C, Networking & Cybersecurity Fundamentals',
  ],

  problemSolving: {
    total: '1,600+',
    summary: 'Data Structures & Algorithms problems solved',
    platforms: [
      { name: 'SkillRack', count: 745, href: 'https://www.skillrack.com/faces/resume.xhtml?id=431024&key=ee9ce5acc4bbd02096dd68255cd0a008c76ae943' },
      { name: 'CodeChef', count: 568, href: 'https://www.codechef.com/users/bharathis28' },
      { name: 'LeetCode', count: 331, href: 'https://leetcode.com/u/bharathi_senthilkumar28/' },
    ],
  },

  achievements: [
    'Solved 1,600+ Data Structures & Algorithms problems across LeetCode (331), CodeChef (568) and SkillRack (745).',
    'Published at IEEE ICSSS 2025 on Cloud-DevOps synergy for ML lifecycle management.',
  ],

  knowledgeGraph: {
    nodes: [
      {
        id: 'education-cit',
        type: 'education',
        label: 'Chennai Institute of Technology',
        summary: 'B.E. Electronics and Communication Engineering, 2023-2027, CGPA 8.9/10, Chennai, India.',
        aliases: ['CIT', 'ECE', 'college', 'education', 'degree', 'university'],
      },
      {
        id: 'skill-fastapi',
        type: 'skill',
        label: 'FastAPI',
        summary: 'Primary backend framework across CodeAtlas, Orchestra and earlier API work; REST design, RBAC/JWT, SSE streaming.',
        aliases: ['backend', 'api', 'rest', 'fastapi'],
      },
      {
        id: 'skill-nextjs',
        type: 'skill',
        label: 'Next.js',
        summary: 'Next.js 15 with React and Tailwind CSS; also used for API routes in API Reliability Lab.',
        aliases: ['nextjs', 'next.js', 'frontend', 'react', 'tailwind'],
      },
      {
        id: 'skill-postgresql',
        type: 'skill',
        label: 'PostgreSQL',
        summary: 'Durable storage with pgvector for embeddings and long-term agent memory; Prisma as ORM in API Reliability Lab.',
        aliases: ['database', 'sql', 'postgres', 'postgresql', 'pgvector', 'prisma'],
      },
      {
        id: 'skill-redis',
        type: 'skill',
        label: 'Redis',
        summary: 'Fail-closed quota ledgers, short-term agent memory, tiered rate limiting and hot-path caching.',
        aliases: ['cache', 'redis', 'rate limiting', 'quota'],
      },
      {
        id: 'skill-retrieval',
        type: 'skill',
        label: 'Retrieval & RAG',
        summary: 'Hybrid retrieval combining semantic and keyword (BM25) search via Reciprocal Rank Fusion; tree-sitter chunking; recall@k and MRR benchmarks in CI; LLM-as-judge evaluation.',
        aliases: ['rag', 'retrieval', 'vector search', 'embeddings', 'rrf', 'qdrant', 'hybrid search'],
      },
      {
        id: 'skill-agentic',
        type: 'skill',
        label: 'Agentic AI',
        summary: 'LangGraph planner-tool-reviewer loops, multi-agent orchestration, and durable replayable run records with per-step cost and latency.',
        aliases: ['agentic ai', 'agents', 'langgraph', 'multi-agent', 'orchestration'],
      },
      {
        id: 'skill-cloud',
        type: 'skill',
        label: 'Cloud & DevOps',
        summary: 'Google Cloud Platform, Cloudflare Workers, Vercel, Render, Docker, and GitHub Actions CI/CD.',
        aliases: ['gcp', 'google cloud', 'cloudflare', 'vercel', 'docker', 'ci/cd', 'devops', 'cloud'],
      },
      {
        id: 'project-codeatlas',
        type: 'project',
        label: 'CodeAtlas',
        summary: 'RAG system answering questions over whole GitHub repositories with cited file/line references. Tree-sitter chunking across 12 languages, hybrid retrieval via RRF, recall@5 raised from 67.3% to 98.1% (MRR 0.824), prompt tokens cut 95-98%, re-index cut from 7.9s to 0.4s, MCP server, 341 tests.',
        aliases: ['codeatlas', 'code atlas', 'code intelligence', 'code search'],
      },
      {
        id: 'project-orchestra',
        type: 'project',
        label: 'Orchestra',
        summary: 'Agentic AI platform with two LangGraph workflows (tool-calling agent; planner-researcher-writer-reviewer team) where every run is a replayable trace with per-step latency, tokens and cost. RAG on pgvector with source citations, two-tier memory, LLM-as-judge evaluation, 0.4-0.9s chat and 2.3s warm RAG, 162 backend tests.',
        aliases: ['orchestra', 'agent platform', 'agentic platform'],
      },
      {
        id: 'project-api-reliability-lab',
        type: 'project',
        label: 'API Reliability Lab',
        summary: 'Full-stack SaaS that load-tests public APIs with 1-20 concurrent requests, reports p50/p95 latency, runs scheduled uptime monitors, and generates Zod-validated LLM risk verdicts measured with Cohen\'s kappa. 43 Vitest and 7 Playwright tests in CI.',
        aliases: ['api reliability lab', 'reliability lab', 'saas', 'load testing'],
      },
      {
        id: 'project-verifix',
        type: 'project',
        label: 'VeriFix',
        summary: 'Verification-gated LLM agent for network fault repair, built at ERNET India. The LLM proposes a fix; an independent gate re-tests the network before allowing it; a controller re-checks, executes and rolls back failures. On unseen faults, unsafe fixes dropped from 9% (agent alone) to 0% (with the gate). Mininet, 3 topologies.',
        aliases: ['verifix', 'verification gateway', 'network agent', 'fault remediation'],
      },
      {
        id: 'publication-acdof',
        type: 'publication',
        label: 'IEEE ICSSS 2025 - ACDOF',
        summary: 'A Literature Review on Cloud-DevOps Synergy for Scalable and Reliable Machine Learning Lifecycle Management. Proposed the Adaptive Cloud-DevOps Orchestration Framework (ACDOF).',
        aliases: ['acdof', 'ieee', 'publication', 'research', 'paper', 'icsss'],
      },
      {
        id: 'experience-ernet',
        type: 'experience',
        label: 'ERNET India',
        summary: 'AI/ML Intern at ERNET India, Chennai, from August 2026 to the present - her current role. Designing and developing VeriFix, a verification-gated LLM agent for network fault repair; built the Mininet test network (3 topologies), fault scenarios and evaluation pipeline. On unseen faults, unsafe fixes dropped from 9% to 0% with the gate.',
        aliases: ['ernet', 'ernet india', 'current internship', 'current role', 'aiml internship', 'ai/ml intern'],
      },
      {
        id: 'experience-imd',
        type: 'experience',
        label: 'India Meteorological Department',
        summary: 'Software Development Intern at RMC Chennai, Nov - Dec 2024. Built a Python geospatial tool (wradlib, GDAL, QGIS) simulating terrain blockage of the Doppler weather radar beam with 30 m satellite terrain data over 250 km; evaluated a proposed radar relocation and the analysis supported keeping the current site.',
        aliases: ['imd', 'doppler weather radar', 'weather radar', 'internship', 'meteorological'],
      },
      {
        id: 'theme-backend-systems',
        type: 'theme',
        label: 'Backend systems',
        summary: 'FastAPI, REST design, RBAC/JWT, SSE streaming, rate limiting, and reliability engineering with fallbacks and quotas designed in.',
        aliases: ['backend systems', 'api engineering', 'systems'],
      },
      {
        id: 'theme-credentials',
        type: 'theme',
        label: 'Certifications',
        summary: 'Google Cloud Certified: Cloud Digital Leader; Google Cloud Learning Paths in Cloud Engineering and Generative AI; SQL Programming (SkillRack, Coursera); CISCO Programming in C, Networking and Cybersecurity Fundamentals.',
        aliases: ['certifications', 'credentials', 'certificates', 'google cloud certified'],
      },
      {
        id: 'theme-problem-solving',
        type: 'theme',
        label: 'Problem solving',
        summary: 'Over 1,600 Data Structures and Algorithms problems solved: SkillRack 745, CodeChef 568, LeetCode 331.',
        aliases: ['dsa', 'leetcode', 'codechef', 'skillrack', 'problem solving', 'competitive programming'],
      },
    ],
    edges: [
      { from: 'skill-fastapi', to: 'project-codeatlas', relation: 'powers', weight: 5 },
      { from: 'skill-fastapi', to: 'project-orchestra', relation: 'powers', weight: 5 },
      { from: 'skill-nextjs', to: 'project-api-reliability-lab', relation: 'powers', weight: 5 },
      { from: 'skill-nextjs', to: 'project-codeatlas', relation: 'supports', weight: 3 },
      { from: 'skill-nextjs', to: 'project-orchestra', relation: 'supports', weight: 3 },
      { from: 'skill-retrieval', to: 'project-codeatlas', relation: 'powers', weight: 5 },
      { from: 'skill-retrieval', to: 'project-orchestra', relation: 'powers', weight: 4 },
      { from: 'skill-agentic', to: 'project-orchestra', relation: 'powers', weight: 5 },
      { from: 'skill-postgresql', to: 'project-orchestra', relation: 'supports', weight: 5 },
      { from: 'skill-postgresql', to: 'project-api-reliability-lab', relation: 'supports', weight: 4 },
      { from: 'skill-redis', to: 'project-codeatlas', relation: 'bounds', weight: 4 },
      { from: 'skill-redis', to: 'project-orchestra', relation: 'accelerates', weight: 4 },
      { from: 'skill-redis', to: 'project-api-reliability-lab', relation: 'accelerates', weight: 3 },
      { from: 'skill-cloud', to: 'project-orchestra', relation: 'hosts', weight: 4 },
      { from: 'skill-cloud', to: 'project-api-reliability-lab', relation: 'hosts', weight: 3 },
      { from: 'project-codeatlas', to: 'theme-backend-systems', relation: 'demonstrates', weight: 5 },
      { from: 'project-orchestra', to: 'theme-backend-systems', relation: 'demonstrates', weight: 5 },
      { from: 'project-api-reliability-lab', to: 'theme-backend-systems', relation: 'demonstrates', weight: 5 },
      { from: 'publication-acdof', to: 'skill-cloud', relation: 'reviews', weight: 4 },
      { from: 'experience-ernet', to: 'education-cit', relation: 'during', weight: 3 },
      { from: 'experience-ernet', to: 'project-verifix', relation: 'built', weight: 5 },
      { from: 'skill-agentic', to: 'project-verifix', relation: 'powers', weight: 4 },
      { from: 'experience-imd', to: 'education-cit', relation: 'during', weight: 3 },
      { from: 'theme-problem-solving', to: 'education-cit', relation: 'alongside', weight: 3 },
    ],
  },

  contact: {
    intro:
      'Open to SDE, backend and AI roles from 2027. Email is the fastest way to reach me.',
    email: 'bharathisenthilkumar28@gmail.com',
    emailComposeUrl:
      'https://mail.google.com/mail/?view=cm&fs=1&to=bharathisenthilkumar28@gmail.com',
    location: 'Chennai, India',
    footer: 'Designed & built by Bharathi S',
  },

  socialLinks: {
    github: {
      href: 'https://github.com/BharathiSen/',
      ariaLabel: 'GitHub profile',
      title: 'GitHub',
      handle: 'github.com/BharathiSen',
    },
    linkedin: {
      href: 'https://www.linkedin.com/in/bharathisenthilkumar28/',
      ariaLabel: 'LinkedIn profile',
      title: 'LinkedIn',
      handle: 'linkedin.com/in/bharathisenthilkumar28',
    },
  },
};
