// Single source of truth for every word on the site.
// Facts mirror the Dec 2026 resume and the measured results in each repository.

export const profile = {
  name: { first: "Pavan Sai", accent: "Sasidhar", last: "Appalla" },
  shortName: "Sasidhar Appalla",
  role: "Software Engineer",
  focus: "Backend & Applied AI/ML",
  lede:
    "I build production backends and the AI systems that run on them: RAG pipelines, LLM workflows, and PyTorch models, measured before they ship.",
  location: "Raleigh, NC",
  status: "Open to Software Engineer and AI/ML roles",
  email: "sasidharapalla@gmail.com",
  linkedin: "https://www.linkedin.com/in/sasidhar-appalla/",
  github: "https://github.com/sasidharappalla",
};

export const spec: { label: string; value: string }[] = [
  { label: "Based in", value: "Raleigh, NC" },
  { label: "Education", value: "Master of Computer Science, NC State '26" },
  { label: "Experience", value: "1.5 yrs full-time + ISRO internship" },
  { label: "Languages", value: "Python · TypeScript · Go · SQL" },
  { label: "Focus", value: "RAG, LLM workflows, distributed systems" },
];

// Animated readout in the hero. Values come from eval/scifact_results.json in the DocuQuery repo.
export const evalReadout = {
  title: "docuquery / eval.benchmark",
  rows: [
    { metric: "vector nDCG@10", value: 0.645, display: "0.645" },
    { metric: "hybrid nDCG@10", value: 0.687, display: "0.687" },
    { metric: "hybrid recall@10", value: 0.836, display: "0.836" },
  ],
  footer: "BEIR SciFact · 5,183 documents · 300 queries",
};

export const proof: { figure: string; unit?: string; caption: string; source: string }[] = [
  { figure: "100K", unit: "+", caption: "clinical and research records processed per day", source: "Rygen BioPharma" },
  { figure: "0", caption: "of 4,000 events lost with Kafka down and a service killed mid-run", source: "LabFlow" },
  { figure: "0.91", caption: "balanced accuracy on held-out wearable-sensor data", source: "Terrain recognition" },
  { figure: "85", unit: "%+", caption: "test coverage held across 12+ production releases", source: "Rygen BioPharma" },
];

export const experience = [
  {
    company: "Rygen BioPharma",
    role: "Software Engineer",
    place: "Remote · Hyderabad, India",
    start: "Mar 2023",
    end: "Aug 2024",
    summary: "Research platform, data pipelines, and release quality for a biotech startup.",
    points: [
      "Built and owned a research collaboration platform (Flask, React, PostgreSQL) used by 30+ people across 4 departments, with 20+ REST and GraphQL APIs.",
      "Engineered Python/SQL ingestion and ETL pipelines on Kafka and Redis processing 100K+ clinical and research records a day; automated validation cut data-quality errors by 50%.",
      "Delivered 10+ React dashboards that put pipeline data in front of researchers and leadership.",
      "Held 85%+ test coverage with pytest suites gated in Jenkins and GitHub Actions across 12+ releases, and debugged production incidents end to end.",
    ],
    stack: ["Python", "Flask", "React", "PostgreSQL", "Kafka", "Redis", "Jenkins"],
  },
  {
    company: "ISRO · National Remote Sensing Centre",
    role: "Software Engineering Intern",
    place: "Nagpur, India",
    start: "Jun 2022",
    end: "Aug 2022",
    summary: "Satellite data processing for India's space agency.",
    points: [
      "Automated Python/SQL processing pipelines for 20+ satellite remote-sensing datasets.",
      "Added caching and validation stages that raised throughput by 25% and caught data-quality defects before analysis.",
    ],
    stack: ["Python", "SQL", "Remote sensing"],
  },
];

export type Project = {
  index: string;
  name: string;
  kind: string;
  dates: string;
  thesis: string;
  points: string[];
  stack: string[];
  metric?: { figure: string; label: string };
  href?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    name: "AtlasStore",
    kind: "Distributed object storage in Go",
    dates: "2026",
    thesis: "An S3-style store that repairs itself when a storage node dies.",
    points: [
      "Four services keep three copies of every 4 MB chunk. A write is acknowledged once two copies are on disk, and new versions appear atomically.",
      "In tests that kill a real storage node, every chunk was back to three copies within 50 seconds. A background scrub finds and replaces corrupted copies.",
      "Streams objects instead of buffering them: a 1 GB upload and download peaked at 65 MB of gateway memory.",
    ],
    stack: ["Go", "PostgreSQL", "Docker", "Prometheus"],
    metric: { figure: "≤50s", label: "to full repair" },
    href: "https://github.com/sasidharappalla/atlasstore",
  },
  {
    index: "02",
    name: "DocuQuery",
    kind: "RAG document Q&A platform",
    dates: "2026",
    thesis: "Answers from your PDFs with citations, and search quality measured on a public benchmark.",
    points: [
      "Hybrid search merges vector similarity with BM25 keyword matching. On BEIR SciFact it ranks 6.5% better than vector search alone, for about 4 ms more per query.",
      "Claude and OpenAI are interchangeable, answers cite their passages, and a mock provider lets everything run without an API key.",
      "Packaged for Azure AKS with Helm and Terraform, with Prometheus metrics and structured logs.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "ChromaDB", "Helm", "Terraform"],
    metric: { figure: "+6.5%", label: "better ranking than vector search" },
    href: "https://github.com/sasidharappalla/rag-qa-system",
  },
  {
    index: "03",
    name: "Project Athithi",
    kind: "Multilingual LLM concierge for hotels",
    dates: "Dec 2025 – Mar 2026",
    thesis: "WhatsApp messages in any Indian language become routed staff tasks, without a guest app.",
    points: [
      "Language detection with Sarvam AI, then intent classification and reply generation with Claude Haiku, with a keyword-classifier fallback when the model is unavailable.",
      "Async FastAPI and PostgreSQL backend (SQLAlchemy, Alembic) and a Next.js operations dashboard for live conversations, tasks, and FAQs.",
    ],
    stack: ["FastAPI", "Claude API", "Sarvam AI", "PostgreSQL", "Next.js"],
    metric: { figure: "0", label: "apps for guests to install" },
    note: "Private repository",
  },
  {
    index: "04",
    name: "Terrain Recognition",
    kind: "Deep learning on wearable sensors",
    dates: "Jan – Apr 2025",
    thesis: "Classifying how someone is walking (hard ground, soft ground, stairs) from raw IMU signals.",
    points: [
      "Started from an MLP on hand-crafted features (0.81 balanced accuracy), benchmarked against a random forest.",
      "Moved to a deep model on raw time series that reached 0.91 and 0.87 balanced accuracy on two held-out test sets.",
    ],
    stack: ["PyTorch", "scikit-learn", "NumPy"],
    metric: { figure: "0.91", label: "balanced accuracy" },
    note: "NC State Neural Networks",
  },
];

export const moreWork: { name: string; line: string; href?: string; tag: string }[] = [
  {
    name: "LabFlow",
    line: "Event pipeline with a transactional outbox. Under test, 4,000 of 4,000 events were counted exactly once with Kafka stopped and the processor killed mid-run.",
    tag: "TypeScript · Kafka · Airflow",
    href: "https://github.com/sasidharappalla/labflow",
  },
  {
    name: "BlindReview",
    line: "Resume-sharing platform that detects and redacts personal information before anything is published.",
    tag: "FastAPI · Redis workers · Next.js",
    href: "https://github.com/sasidharappalla/blindreview",
  },
  {
    name: "Chimera AR",
    line: "Mixed-reality room painting for Meta Quest, using room scanning and spatial anchors.",
    tag: "Unity · C# · Meta XR SDK",
    href: "https://github.com/sasidharappalla/ChimeraAR",
  },
];

export const capabilities = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Go", "SQL", "Java", "C++", "Bash"] },
  {
    group: "Machine learning & AI",
    items: ["PyTorch", "scikit-learn", "Hugging Face", "LangChain", "RAG", "LLM evaluation", "Prompt engineering", "NLP"],
  },
  {
    group: "Backend & data",
    items: ["FastAPI", "Flask", "Node.js", "React", "Next.js", "PostgreSQL", "Redis", "Kafka", "RabbitMQ", "Airflow"],
  },
  {
    group: "Cloud & delivery",
    items: ["AWS", "Azure AKS", "Docker", "Kubernetes", "Helm", "Terraform", "GitHub Actions", "Prometheus"],
  },
];

export const education = [
  {
    school: "North Carolina State University",
    degree: "Master of Computer Science",
    dates: "Aug 2024 – May 2026",
    detail: "GPA 3.53 / 4.00",
    courses: "Neural Networks · Deep Learning Beyond Accuracy · Cognitive Systems · Algorithms · Software Engineering · DBMS",
  },
  {
    school: "Gandhi Institute of Technology and Management",
    degree: "B.Tech Computer Science & Engineering (Cybersecurity)",
    dates: "2020 – 2024",
    detail: "CGPA 8.65 / 10",
    courses: "Operating Systems · Computer Networks · Cryptography · Compiler Design · Intro to AI",
  },
];

export const credentials = [
  { name: "Certified Ethical Hacker (CEH)", by: "EC-Council, 2023 – 2026" },
  { name: "Accelerated Computing with CUDA Python", by: "NVIDIA Deep Learning Institute" },
  { name: "“Detecting Malware in the Age of AI”", by: "Co-authored paper, accepted by IJIRT, 2024" },
];
