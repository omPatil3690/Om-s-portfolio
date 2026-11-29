// ─── Real Content: Om Patil Portfolio ──────────────────────────────────────────

export interface Exam {
  name: string
  year: number
  rank?: string
  percentile?: number
  score?: string
  note?: string
}

export const exams: Exam[] = [
  {
    name: 'Smart India Hackathon (SIH) 2025',
    year: 2025,
    rank: 'Top 7 of 140+ teams (Internal) / National Finalist',
    score: 'Special Mention Trophy from ISRO Evaluators',
    note: 'Equipped 120B parameter GPT-OSS with vision capabilities for ISRO Earth Observation data (Image Captioning & VQA).',
  },
  {
    name: 'International Mathematics Olympiad',
    year: 2020,
    rank: 'Gold Medalist (2x)',
    note: 'Awarded two gold medals in International Mathematics Olympiads.',
  },
  {
    name: 'AISSE (Class X) - Dr. D.Y. Patil Shantiniketan School',
    year: 2021,
    percentile: 98.6,
    score: '98.6%',
    rank: 'District Topper & Top 1% in State',
    note: 'Secured 1st rank in Kolhapur district and ranked in top 1% across Maharashtra state.',
  },
]

export interface Certification {
  title: string
  issuer: string
  date: string
  verifyUrl?: string
  credentialId?: string
  description?: string
}

export const certifications: Certification[] = [
  {
    title: 'Building Transformer-Based Natural Language Processing Applications',
    issuer: 'NVIDIA Deep Learning Institute (DLI)',
    date: '2024',
    description: '40+ hrs & 10+ GPU labs on transformer architectures, attention mechanisms, and multi-GPU acceleration.',
  },
  {
    title: 'Accelerated Computing with CUDA C/C++',
    issuer: 'NVIDIA Deep Learning Institute (DLI)',
    date: '2024',
    description: 'Parallel kernel programming, memory hierarchy optimization, and high-performance computing.',
  },
  {
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA Deep Learning Institute (DLI)',
    date: '2024',
    description: 'Computer vision, recurrent neural networks, hyperparameter optimization, and deployment.',
  },
  {
    title: 'Deep Learning Specialization',
    issuer: 'DeepLearning.AI / Coursera (Andrew Ng)',
    date: '2023',
    description: 'Neural networks, hyperparameter tuning, CNNs, Sequence Models, and Transformers.',
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'Stanford University & DeepLearning.AI',
    date: '2023',
    description: 'Supervised learning, advanced learning algorithms, unsupervised learning, and recommender systems.',
  },
]

export interface Experience {
  role: string
  company: string
  duration: string
  location?: string
  impact: string[]
  stack?: string[]
  link?: string
}

export const experiences: Experience[] = [
  {
    role: 'Generative AI Intern',
    company: 'Invimatic Technologies Pvt. Ltd.',
    duration: 'June 2026 – August 2026',
    location: 'Pune / Remote',
    impact: [
      'Contributed to "Maya" — an enterprise autonomous product demo platform crawling web apps, constructing verified UI state graphs, and delivering live interactive product demos.',
      'Developed browser automation workflows using Playwright, FastAPI, and Agentic AI workflows for intelligent form interactions and adaptive follow-up engagement.',
      'Engineered AI safety guardrails and prompt injection defenses to prevent unauthorized agent actions or tampering with sensitive form data.',
      'Tackled production challenges: API rate limiting, token cost optimization, context reduction, and unnecessary LLM call reduction.',
    ],
    stack: ['FastAPI', 'Playwright', 'Agentic AI', 'OpenAI / Gemini LLMs', 'Python', 'LangGraph'],
  },
  {
    role: 'Core Team Member (AI/ML)',
    company: 'Google Developer Groups (GDG), IIIT Nagpur',
    duration: '2024 – 2025',
    location: 'IIIT Nagpur',
    impact: [
      'Mentored 15+ students and guided 5+ project teams in ML fundamentals, PyTorch development, and real-world project deployment.',
      'Led technical planning and execution of 6+ workshops and events, engaging over 500+ participants in AI/ML and software engineering.',
    ],
    stack: ['Python', 'PyTorch', 'Community Mentorship', 'Workshop Leadership'],
  },
]

export interface Project {
  id: string
  title: string
  tagline: string
  heroEmoji: string
  problem: string
  approach: string
  stack: string[]
  results: string[]
  github?: string
  demo?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'potato-diagnosis',
    title: 'PotatoCapDS2026 & DAF-BLIP Diagnosis',
    tagline: 'Disease-Aware Vision-Language Framework for Agricultural Field Diagnosis',
    heroEmoji: '🥔',
    problem: 'Early detection and descriptive diagnosis of tuber diseases are critical for food security, yet existing CV models only classify without contextual natural language descriptions.',
    approach: 'Trained DAF-BLIP on real-world PotatoCapDS2026 dataset; conducted a benchmark comparative study across CNN-LSTM, Vision Transformer (ViT), and BLIP architectures for multi-modal crop disease captioning.',
    stack: ['Python', 'PyTorch', 'BLIP', 'Vision Transformers', 'CNN-LSTM', 'Computer Vision'],
    results: [
      'Published in the Journal of the European Association for Potato Research.',
      'Assessed across BLEU, METEOR, ROUGE-L, and CIDEr metrics with benchmark-setting caption accuracy.',
      'Co-authored research manuscript submitted for journal review.',
    ],
    featured: true,
  },
  {
    id: 'federated-remote-sensing',
    title: 'Federated Vision-Language Learning for Remote Sensing',
    tagline: 'Privacy-Preserving Distributed Multimodal Captioning for Satellite Imagery',
    heroEmoji: '🛰️',
    problem: 'Satellite and Earth observation data is distributed across diverse agencies with high security, privacy restrictions, and non-IID data distributions.',
    approach: 'Built a distributed multimodal framework fine-tuning BLIP across 3 independent heterogeneous clients (VRSBench, RSICD, UCM) with 50,000+ satellite image-caption pairs using FedAvg for decentralized weight aggregation.',
    stack: ['Python', 'Federated Learning (FedAvg)', 'BLIP', 'PyTorch', 'Transformers', 'Multimodal AI'],
    results: [
      'Reduced global federated loss from 0.92 to 0.53.',
      'Improved aggregated caption quality from BLEU 0.70 to 0.82 without centralized raw imagery storage.',
      'Co-authored preprint manuscript on privacy-preserving satellite image understanding.',
    ],
    featured: true,
  },
  {
    id: 'local-multimodal-rag',
    title: 'Multimodal Local AI RAG System',
    tagline: '100% Offline, Privacy-Preserving Agentic Document Ingestion & Querying',
    heroEmoji: '🔒',
    problem: 'Enterprise documents contain sensitive data that cannot be sent to third-party proprietary APIs, while edge hardware constraints cause high latency and hallucination.',
    approach: 'Engineered an autonomous multimodal ingestion pipeline (PyPDF2, PIL, Librosa) with FAISS vector indexing, hybrid retrieval (BM25 + vector search), query rewriting, context grounding, and local Ollama LLM execution orchestrated via LangGraph.',
    stack: ['Python', 'FastAPI', 'Next.js', 'FAISS', 'LangGraph', 'Ollama', 'BM25'],
    results: [
      'Boosted retrieval recall from 76% to 89% and overall answer accuracy from 81% to ~93%.',
      'Cut retrieval context overhead by 60% with zero external API calls.',
    ],
    featured: true,
  },
  {
    id: 'medadvr',
    title: 'MedAdvR: Adversarial Robustness for Brain MRI',
    tagline: 'Generator-Defender Architecture & Cross-Task Consistency for Medical Imaging',
    heroEmoji: '🧠',
    problem: 'Deep learning models for medical image segmentation and classification can be fooled by subtle perturbations, risking critical misdiagnoses.',
    approach: 'Designed a residual U-Net adversarial generator testing U-Net, U-Net++, and Attention U-Net architectures, introducing cross-task consistency mechanisms flagging disagreements between tumor localization and classification.',
    stack: ['PyTorch', 'Residual U-Net', 'Attention U-Net', 'Adversarial Learning', 'Medical Imaging'],
    results: [
      'Balanced perturbation strength with radiological visual realism.',
      'Engineered automated cross-task human-in-the-loop review triggers.',
    ],
    featured: true,
  },
  {
    id: 'sih-isro-gpt-oss',
    title: 'ISRO GPT-OSS120B Multimodal Adaptation',
    tagline: 'SIH 2025 National Finalist — Special Mention Trophy from ISRO',
    heroEmoji: '🚀',
    problem: 'ISRO required a 120-billion parameter open-weights model to interpret high-resolution Earth Observation (EO) data for captioning and Visual Question Answering under tight hardware limits.',
    approach: 'Built a trainable CLIP2LLM Adapter aligning CLIP-ViT visual feature embeddings with GPT-OSS representations; leveraged Lightning AI distributed cloud GPU infrastructure to load and train the 60 GB model during a 36-hour hackathon.',
    stack: ['PyTorch', 'CLIP-ViT', 'Adapter Fine-Tuning', 'Distributed GPU Computing', 'Lightning AI'],
    results: [
      'Awarded Special Mention Trophy from ISRO evaluators at SIH 2025 national finals.',
      'Ranked in Top 7 of 140+ teams internally and competed against 50+ national finalist teams.',
    ],
    featured: true,
  },
]

export interface MiniProject {
  title: string
  description: string
  tags: string[]
  github?: string
  demo?: string
}

export const miniProjects: MiniProject[] = [
  {
    title: 'SwiftCourt — Sports Venue Booking Platform',
    description: 'Full-stack platform with multi-role dashboards (users, owners, admins) and Razorpay webhook verification ensuring 100% verified transactions.',
    tags: ['Web', 'React.js', 'Node.js', 'PostgreSQL', 'Express.js'],
  },
  {
    title: 'FinTrack — AI Finance Tracker',
    description: 'Full-stack AI-based finance tracking application supporting 10+ transaction categories, Clerk authentication, Neon serverless PostgreSQL, and Drizzle ORM.',
    tags: ['GenAI', 'Next.js', 'TypeScript', 'Clerk', 'PostgreSQL', 'Drizzle'],
  },
  {
    title: 'Enterprise Knowledge Agent',
    description: 'LangGraph planner with MCP tool calling, Neo4j graph retrieval, BM25 keyword search, Qdrant semantic search, and cross-encoder reranking for multi-hop enterprise reasoning.',
    tags: ['GenAI', 'LangGraph', 'Neo4j', 'Qdrant', 'RAG'],
  },
  {
    title: 'High-Performance CUDA & OpenMP Acceleration',
    description: 'GPU-accelerated parallel kernels and multi-threaded CPU computing achieving up to 10x throughput improvements.',
    tags: ['HPC', 'CUDA', 'C++', 'OpenMP'],
  },
]

export interface Reading {
  title: string
  author: string
  type: 'paper' | 'book' | 'article'
  takeaway: string
  link?: string
  year?: number
}

export const readings: Reading[] = [
  {
    title: 'Attention Is All You Need',
    author: 'Vaswani et al. (Google Brain / Research)',
    year: 2017,
    type: 'paper',
    takeaway: 'Demystified how self-attention replaces recurrence entirely — the foundation that turned my curiosity into my AIML specialization.',
  },
  {
    title: 'Segmenting Across Places: Fair Transfer Learning with Satellite Imagery',
    author: 'Chunara Lab (NYU)',
    year: 2023,
    type: 'paper',
    takeaway: 'Resonated directly with my remote sensing work: domain shift across geography requires fairness and distribution-aware adaptation.',
  },
  {
    title: 'BLIP: Bootstrapping Language-Image Pre-training',
    author: 'Li et al. (Salesforce Research)',
    year: 2022,
    type: 'paper',
    takeaway: 'Showed the power of multimodal bootstrapping for vision-language generation, which formed the core of DAF-BLIP and our federated satellite models.',
  },
  {
    title: 'Deep Learning',
    author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
    year: 2016,
    type: 'book',
    takeaway: 'Solidified the mathematical foundations of optimization, representation learning, and adversarial dynamics.',
  },
]

export interface ResearchInterest {
  theme: string
  description: string
  relatedProjects?: string[]
}

export const researchInterests: ResearchInterest[] = [
  {
    theme: 'Multimodal Foundation Models & Vision-Language Architectures',
    description: 'Extending cross-attention and adapter architectures for complex cross-domain tasks — spanning agricultural pathology, high-resolution satellite remote sensing, and visual question answering.',
    relatedProjects: ['PotatoCapDS2026', 'Federated Remote Sensing', 'ISRO GPT-OSS120B'],
  },
  {
    theme: 'Federated Learning & Non-IID Generalization',
    description: 'Mitigating client drift, data heterogeneity, and non-IID distributions in collaborative distributed learning environments while preserving strict data locality.',
    relatedProjects: ['Federated Remote Sensing'],
  },
  {
    theme: 'Adversarial Robustness & Trustworthy Medical AI',
    description: 'Developing generator-defender systems and cross-task consistency checks to safeguard medical image segmentation and clinical decision support from perturbations.',
    relatedProjects: ['MedAdvR'],
  },
  {
    theme: 'Autonomous Agentic Systems & Efficient Inference',
    description: 'Constructing multi-agent reasoning graphs (LangGraph, MCP), hybrid retrieval architectures, model quantization, and low-latency local inference pipelines.',
    relatedProjects: ['Multimodal Local RAG', 'Enterprise Knowledge Agent', 'Maya (Invimatic)'],
  },
]

export interface ToolCategory {
  category: string
  tools: string[]
}

export const toolkit: ToolCategory[] = [
  {
    category: 'Languages',
    tools: ['Python', 'C', 'C++', 'Java', 'TypeScript', 'JavaScript'],
  },
  {
    category: 'AI / Deep Learning',
    tools: ['PyTorch', 'Vision Transformers (ViT)', 'BLIP', 'CNN-LSTM', 'NLP', 'Computer Vision', 'scikit-learn'],
  },
  {
    category: 'GenAI & Agentic Systems',
    tools: ['LangChain', 'LangGraph', 'RAG', 'Vector Databases (FAISS, Qdrant)', 'Neo4j', 'Ollama (Local LLMs)', 'OpenAI / Gemini APIs'],
  },
  {
    category: 'Web & Backend',
    tools: ['Next.js', 'React.js', 'FastAPI', 'Node.js', 'Express.js', 'Tailwind CSS', 'PostgreSQL', 'MySQL', 'MongoDB', 'REST APIs'],
  },
  {
    category: 'HPC & Systems',
    tools: ['CUDA C/C++', 'OpenMP', 'Distributed GPU Computing', 'Playwright', 'Docker'],
  },
  {
    category: 'CS Core Fundamentals',
    tools: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks', 'Parallel & Distributed Computing'],
  },
]
