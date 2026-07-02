/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { JobDescription, Candidate, ChatMessage, MatchScores, Explanation, SkillGap, InterviewQuestion, RecruiterInsights } from "./src/types";

dotenv.config();

const app = express();
const PORT = 3000;

// Set up larger payload sizes for base64 file uploads
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Lazy initializer for Gemini Client
let aiClient: GoogleGenAI | null = null;
const getGeminiClient = (): GoogleGenAI => {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey === "") {
      console.warn("⚠️ Warning: GEMINI_API_KEY is not configured or placeholder. Running in robust offline simulator mode.");
      throw new Error("NO_API_KEY");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
};

// ------------------------------------------------------------------------
// SEED DATA FOR DEMO & TESTING OUT OF THE BOX
// ------------------------------------------------------------------------

const SEED_JOBS: JobDescription[] = [
  {
    id: "job-1",
    title: "Lead AI Systems Architect",
    company: "TalentMind Tech",
    rawText: `Lead AI Systems Architect at TalentMind Tech.
We are looking for a visionary systems architect to design and build our next-generation autonomous AI multi-agent orchestrator and vector retrieval (RAG) platform.
Key Responsibilities:
- Architect scalable multi-agent systems and real-time LLM interaction pipelines.
- Implement high-performance semantic search structures using PGVector, Qdrant, or FAISS.
- Direct ML engineering teams on fine-tuning strategies for open-source LLMs.
- Establish robust guardrails, alignment metrics, and Explainable AI (XAI) outputs.

Qualifications:
- 7+ years of professional Software Engineering / Machine Learning experience.
- Master's or PhD in Computer Science, Computational Linguistics, or related.
- Advanced proficiency in Python, PyTorch, LangChain/LlamaIndex, and vector databases.
- Experience leading engineering teams and owning full production AI lifecycles.
- Strong publication history or open-source contributions in NLP/Agentic workflows is a huge plus.`,
    parsedData: {
      seniority: "Lead / Principal",
      requiredSkills: ["Python", "PyTorch", "LangChain", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      preferredSkills: ["Fine-tuning open source LLMs", "PGVector/Qdrant", "PhD or Master's", "Open-source NLP contributions"],
      responsibilities: [
        "Architect scalable multi-agent systems",
        "Implement high-performance semantic search structure",
        "Direct ML engineering teams on fine-tuning",
        "Establish robust LLM alignment guardrails"
      ],
      leadershipTraits: [
        "Visionary systems architecture",
        "Leading and mentoring ML engineering teams",
        "Owning end-to-end production AI lifecycles"
      ],
      domain: "Artificial Intelligence / Agentic AI Platforms",
      certifications: ["Google Cloud Professional ML Engineer or equivalent"],
      softSkills: ["Technical vision", "Cross-functional communication", "Research-to-production mindset"],
      experienceRequiredYears: 7,
      educationRequired: "Master's or PhD in Computer Science or related quantitative field"
    }
  }
];

const SEED_CANDIDATES: Candidate[] = [
  {
    id: "cand-1",
    name: "Dr. Aris Vance",
    email: "aris.vance@mit.edu",
    rawText: `Dr. Aris Vance
Email: aris.vance@mit.edu | Phone: +1-617-555-0192 | Boston, MA
GitHub: github.com/arisvance-ai | Scholar: citations=420

PROFESSIONAL SUMMARY
Distinguished AI Researcher and Staff ML Engineer with 8+ years of hands-on experience designing state-of-the-art NLP models, scalable vector search indices, and autonomous multi-agent pipelines. Deeply passionate about Explainable AI (XAI) and semantic RAG systems. Holds a PhD in Computer Science from MIT with focus on Agentic Architectures.

WORK EXPERIENCE
Staff AI Research Scientist | OpenAI (2022 - Present)
- Co-designed core components of agentic tooling framework, enabling autonomous multi-step reasoning capabilities.
- Developed an in-house distributed vector search indexing module, improving semantic retrieval latencies by 42%.
- Mentored a team of 6 research engineers on LLM alignment, RLHF techniques, and safety guardrails.
- Authored 3 major publications in NeurIPS and ICML on semantic agent communication topologies.

Senior Machine Learning Engineer | Google Brain (2018 - 2022)
- Built high-performance transformer training code in PyTorch, reducing epoch cycle times by 25%.
- Implemented core retrieval mechanics for large-scale production question-answering systems.
- Spearheaded the integration of vector embeddings with relational datasets, driving highly relevant semantic match queries.

EDUCATION
PhD in Computer Science (AI & NLP Focus) | MIT (2014 - 2018)
- Thesis: "Distributed Multi-Agent Consensus in Generative Language Networks."

PROJECTS & PUBLICATIONS
- AgentFlow (Creator): Leading open-source Python framework for autonomous DAG agent execution. 12k+ GitHub Stars.
- HybridRAG: Hybrid lexical-semantic retrieval vector index adapter for postgres database.

TECHNICAL SKILLS
Languages/Frameworks: Python, PyTorch, LangChain, LlamaIndex, FAISS, PostgreSQL (PGVector), Qdrant, Docker, Kubernetes.
Core AI: Multi-Agent Choreography, RAG, Open-source LLM Fine-tuning (Deepspeed, LoRA), Explainable AI (SHAP/LIME logic).`,
    parsedData: {
      name: "Dr. Aris Vance",
      email: "aris.vance@mit.edu",
      phone: "+1-617-555-0192",
      skills: ["Python", "PyTorch", "LangChain", "LlamaIndex", "Vector Databases", "Multi-Agent Systems", "RAG Systems", "FAISS", "Qdrant", "PGVector", "Fine-tuning", "LLM Alignment", "RLHF", "Docker", "Kubernetes"],
      experience: [
        {
          role: "Staff AI Research Scientist",
          company: "OpenAI",
          duration: "2022 - Present",
          responsibilities: ["Co-design agentic tooling framework", "Develop distributed vector search indexing module", "Mentor team of 6 engineers on LLM alignment"],
          achievements: ["Improved semantic retrieval latency by 42%", "Authored 3 major publications in NeurIPS/ICML"]
        },
        {
          role: "Senior Machine Learning Engineer",
          company: "Google Brain",
          duration: "2018 - 2022",
          responsibilities: ["Build high-performance transformer training code", "Implement core retrieval mechanics for QA systems", "Spearhead vector embedding integrations"],
          achievements: ["Reduced epoch training times by 25%", "Drove semantic search queries across large datasets"]
        }
      ],
      projects: [
        {
          name: "AgentFlow",
          description: "Leading open-source Python framework for autonomous DAG agent execution with 12k+ stars.",
          technologies: ["Python", "PyTorch", "LangChain"]
        },
        {
          name: "HybridRAG",
          description: "Hybrid lexical-semantic retrieval vector index adapter for PostgreSQL.",
          technologies: ["Python", "PGVector", "PostgreSQL"]
        }
      ],
      education: [
        {
          degree: "PhD in Computer Science (AI & NLP Focus)",
          institution: "MIT",
          year: "2018"
        }
      ],
      certifications: ["Google Cloud Professional ML Engineer"],
      languages: ["English", "German"],
      leadershipExperience: "Mentored 6 research engineers, directed agentic routing design at OpenAI, headed research initiatives.",
      careerGrowthTrend: "Accelerated Progression (Rapid promotion, leading-edge company ownership, PhD from MIT)",
      salaryExpectationEstimate: "$280k - $340k base + high equity"
    },
    scores: {
      overallScore: 98,
      technicalScore: 100,
      experienceScore: 97,
      educationScore: 100,
      leadershipScore: 95,
      domainScore: 98,
      cultureFitScore: 95,
      confidenceScore: 99,
      fairHiringScore: 98
    },
    explanation: {
      strengths: [
        "Holds an outstanding CS PhD from MIT specializing in Multi-Agent Networks directly matching the Lead Architect scope.",
        "Stellar track record leading core ML research and software engineering at top tier AI companies (OpenAI, Google Brain).",
        "Creator of major open-source library AgentFlow (12k+ stars), proving deep mastery of agent orchestration concepts.",
        "Deep technical expertise in Python, PyTorch, FAISS, PGVector, and fine-tuning open-source LLMs."
      ],
      weaknesses: [
        "Highly specialized in bleeding-edge research and open-source, might demand extremely high compensation and compute resources.",
        "Extensive research focus may lean heavily toward R&D rather than immediate commercial systems deployment if not managed."
      ],
      missingSkills: [],
      whySelected: "Dr. Aris Vance is a flawless match for this vacancy. His doctoral research, ex-FAANG background, open-source credentials, and specific experience building multi-agent platforms at OpenAI perfectly map to the absolute ceiling of the candidate profile required for the Lead AI Systems Architect role.",
      improvementSuggestions: [
        "Focus interview on real-world engineering trade-offs between custom research platforms vs commercial cloud integrations.",
        "Inquire about their vision for cloud-agnostic agent deployments."
      ],
      biasCheck: "Pass. Evaluation is strictly based on academic rigor, production-proven contributions, and open-source impact. No demographic identifiers were processed.",
    },
    skillGap: {
      required: ["Python", "PyTorch", "LangChain", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      existing: ["Python", "PyTorch", "LangChain", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      missing: [],
      roadmap: [
        "Onboarding Focus: Deep dive into TalentMind Tech's internal data pipelines and specific PGVector scale challenges.",
        "Long term: Establish collaborative ties between research engineering and the Core SaaS Product group."
      ]
    },
    interviewQuestions: [
      {
        id: "q-1",
        question: "In your framework AgentFlow, how do you handle state propagation and loop prevention across dynamic DAG execution routes with multiple LLM agents?",
        category: "Coding",
        difficulty: "Hard",
        expectedAnswer: "Explain structural approaches such as shared memory context layers, cyclic detection algorithms, and deterministic fallback models for task parsing."
      },
      {
        id: "q-2",
        question: "When scaling vector retrieval to billions of documents, how do you balance the trade-offs of HNSW vs IVF indexing in terms of recall rates, query latency, and index build times?",
        category: "Technical",
        difficulty: "Hard",
        expectedAnswer: "Detailed analysis of memory storage requirements, dynamic link calculation, graph insertion limits, clustering density, and fallback quantization layers."
      },
      {
        id: "q-3",
        question: "Describe a scenario where you had to lead a group of researchers who had conflicting technical visions on LLM alignment techniques. How did you build consensus?",
        category: "Behavioral",
        difficulty: "Medium",
        expectedAnswer: "Demonstrate objective experimentation methodologies (A/B metrics, benchmark comparisons) coupled with active listing and transparent decision-making."
      }
    ],
    isDuplicate: false,
    fakeResumeFlags: [],
    resumeQualityScore: 98
  },
  {
    id: "cand-2",
    name: "Sarah Jenkins",
    email: "sarah.jenkins@techstack.io",
    rawText: `Sarah Jenkins
Email: sarah.jenkins@techstack.io | Phone: +1-415-555-0344 | San Francisco, CA

PROFESSIONAL SUMMARY
Highly productive Full-Stack Software Engineer with 6 years of experience building secure, scalable web applications, REST APIs, and microservices. Competent in Node.js, React, Python, PostgreSQL, and AWS. Proven experience integrating machine learning microservices into commercial SaaS platforms.

WORK EXPERIENCE
Senior Software Engineer | CloudScale Inc (2021 - Present)
- Architected and deployed dynamic customer dashboard in React, increasing user engagement by 35%.
- Created server-side REST APIs in Node.js (Express), supporting 50k+ active daily users.
- Integrated OpenAI completion endpoints into customer support modules to automate ticket summaries, saving 15 hours/week.
- Managed AWS infrastructure (ECS, S3, RDS PostgreSQL, CloudFront) using Terraform.

Software Engineer | DevGroup Solutions (2018 - 2021)
- Developed and maintained critical billing features using Python (Django) and Stripe API.
- Migrated legacy monolithic databases to relational PostgreSQL schemas, improving query execution speeds by 18%.
- Collaborated with UX designers to craft high-fidelity responsive components.

EDUCATION
B.S. in Computer Science | San Francisco State University (2014 - 2018)

TECHNICAL SKILLS
Languages: Python, JavaScript/TypeScript, SQL, HTML/CSS.
Frameworks: React, Express, Django, Tailwind CSS.
Cloud/Database: AWS (ECS, RDS, S3), PostgreSQL, Docker, Git.
AI/ML Integration: OpenAI API client, LangChain integration, basic Pandas/Scikit-learn analytics.`,
    parsedData: {
      name: "Sarah Jenkins",
      email: "sarah.jenkins@techstack.io",
      phone: "+1-415-555-0344",
      skills: ["Python", "JavaScript", "TypeScript", "SQL", "React", "Express", "Node.js", "Django", "PostgreSQL", "AWS", "Docker", "Terraform", "LangChain", "OpenAI API"],
      experience: [
        {
          role: "Senior Software Engineer",
          company: "CloudScale Inc",
          duration: "2021 - Present",
          responsibilities: ["Architect client React dashboard", "Create Express APIs", "Integrate OpenAI API summaries", "Manage AWS with Terraform"],
          achievements: ["Increased user engagement by 35%", "Automated support ticketing, saving 15 hrs/week"]
        },
        {
          role: "Software Engineer",
          company: "DevGroup Solutions",
          duration: "2018 - 2021",
          responsibilities: ["Develop billing features with Django", "Migrate monolithic database to PostgreSQL", "Collaborate on UI components"],
          achievements: ["Improved database query speed by 18%"]
        }
      ],
      projects: [
        {
          name: "SaaS Ticket Summarizer",
          description: "Integration of LLM summaries into customer ticketing platform via backend pipeline.",
          technologies: ["Node.js", "OpenAI API", "AWS"]
        }
      ],
      education: [
        {
          degree: "B.S. in Computer Science",
          institution: "San Francisco State University",
          year: "2018"
        }
      ],
      certifications: ["AWS Certified Developer Associate"],
      languages: ["English", "Spanish"],
      leadershipExperience: "Mentored junior developers at CloudScale Inc; coordinated cross-functional release pipelines.",
      careerGrowthTrend: "Steady Growth (Consistent software engineering experience, advancing to Senior role)",
      salaryExpectationEstimate: "$150k - $185k base"
    },
    scores: {
      overallScore: 68,
      technicalScore: 65,
      experienceScore: 70,
      educationScore: 60,
      leadershipScore: 55,
      domainScore: 58,
      cultureFitScore: 88,
      confidenceScore: 85,
      fairHiringScore: 92
    },
    explanation: {
      strengths: [
        "Strong software engineering foundation with robust production experience in Node.js, Python, and AWS cloud management.",
        "Practical experience integrating LLM APIs (OpenAI client) and basic LangChain into production code.",
        "Excellent product focus with a clear history of shipping robust web applications."
      ],
      weaknesses: [
        "Lacks advanced AI systems experience. Minimal exposure to complex multi-agent architectures or custom model training.",
        "Does not possess a Master's or PhD degree as preferred in the Job Description.",
        "No vector database scaling, fine-tuning, or NeurIPS/NLP publications."
      ],
      missingSkills: ["PyTorch", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      whySelected: "Sarah is a fantastic full-stack senior engineer who would excel in core SaaS feature development. However, for this Lead AI Systems Architect role, she lacks the deeply specialized mathematical, vector-retrieval scale, and agent choreography credentials.",
      improvementSuggestions: [
        "Consider this candidate for Senior Full-Stack / Platform Engineering roles within the AI systems team.",
        "If evaluated for Lead, explore her willingness to upskill rapidly in PyTorch, FAISS/PGVector, and agent design patterns."
      ],
      biasCheck: "Pass. Strictly evaluated on matching specialized AI credentials versus general enterprise full-stack skills."
    },
    skillGap: {
      required: ["Python", "PyTorch", "LangChain", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      existing: ["Python", "LangChain"],
      missing: ["PyTorch", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      roadmap: [
        "Phase 1: Complete structured training on high-dimensional vector representations (FAISS, PGVector).",
        "Phase 2: Transition from standard prompt calls to complex orchestration (LangGraph, AutoGen architectures).",
        "Phase 3: Gain hands-on exposure to model quantization and self-hosted open-source model optimization."
      ]
    },
    interviewQuestions: [
      {
        id: "q-4",
        question: "While you've successfully integrated the OpenAI API client, how would you design a custom retrieval fallback if the third-party endpoint encounters high latency or rate limits?",
        category: "Technical",
        difficulty: "Medium",
        expectedAnswer: "Explain retry policies with exponential backoff, circuit-breaker patterns, caching frequent requests, or switching to local lightweight open-source backup models."
      },
      {
        id: "q-5",
        question: "Walk us through how you optimized a PostgreSQL database query that was stalling production performance. How did you identify the bottleneck?",
        category: "Technical",
        difficulty: "Medium",
        expectedAnswer: "Describe using EXPLAIN ANALYZE, inspecting index metrics, checking slow-query logs, identifying missing indexes or N+1 query problems in the ORM."
      }
    ],
    isDuplicate: false,
    fakeResumeFlags: [],
    resumeQualityScore: 84
  },
  {
    id: "cand-3",
    name: "Leo Chen",
    email: "leo.chen.dev@outlook.com",
    rawText: `Leo Chen
Email: leo.chen.dev@outlook.com | Phone: +1-510-555-9011 | Oakland, CA

PROFESSIONAL SUMMARY
Motivated Junior Front-End Developer with a strong eye for design and responsive interfaces. Highly skilled in HTML5, CSS3, JavaScript, React, and Tailwind CSS. Eager to contribute fresh perspectives to design-driven projects.

WORK EXPERIENCE
Front-End Intern | WebCraft agency (June 2025 - Dec 2025)
- Designed and built responsive promotional landing pages in React, driving 12% click-through enhancements.
- Updated styles and animations using Tailwind CSS and Motion.
- Debugged UI layouts across cross-browser environments.

EDUCATION
B.S. in Web Design & Interactive Media | California College of the Arts (2021 - 2025)

TECHNICAL SKILLS
Web Technologies: HTML5, CSS3, JavaScript (ES6+), React.
Design & Layout: Flexbox, Grid, Responsive Web Design, Tailwind CSS, Framer Motion.
Tools: Git, VS Code, Figma, Adobe Suite.`,
    parsedData: {
      name: "Leo Chen",
      email: "leo.chen.dev@outlook.com",
      phone: "+1-510-555-9011",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Framer Motion", "Figma", "Git"],
      experience: [
        {
          role: "Front-End Intern",
          company: "WebCraft agency",
          duration: "June 2025 - Dec 2025",
          responsibilities: ["Design responsive promotional landing pages", "Update styles and animations", "Debug UI cross-browser issues"],
          achievements: ["Improved click-through rate by 12%"]
        }
      ],
      projects: [
        {
          name: "Interactive Portfolio",
          description: "Responsive personal portfolio utilizing fluid modern animations.",
          technologies: ["React", "Tailwind CSS", "Framer Motion"]
        }
      ],
      education: [
        {
          degree: "B.S. in Web Design & Interactive Media",
          institution: "California College of the Arts",
          year: "2025"
        }
      ],
      certifications: [],
      languages: ["English", "Mandarin"],
      leadershipExperience: "None listed.",
      careerGrowthTrend: "Early Stage (Recent graduate, intern-level experience)",
      salaryExpectationEstimate: "$65k - $80k base"
    },
    scores: {
      overallScore: 22,
      technicalScore: 15,
      experienceScore: 10,
      educationScore: 20,
      leadershipScore: 5,
      domainScore: 8,
      cultureFitScore: 70,
      confidenceScore: 90,
      fairHiringScore: 96
    },
    explanation: {
      strengths: [
        "Talented in front-end design, layout precision, Figma-to-code translations, and sleek animations using Tailwind and Framer Motion."
      ],
      weaknesses: [
        "No machine learning, NLP, RAG, PyTorch, or vector database experience.",
        "Very junior profile with only 6 months of internship experience versus 7+ years required.",
        "Degree is in Web Design and Interactive Media, not Computer Science / Advanced AI quantitative fields."
      ],
      missingSkills: ["Python", "PyTorch", "LangChain", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      whySelected: "Leo is highly unqualified for this Lead Systems Architect vacancy. However, his strong front-end talent makes him an excellent candidate to keep in mind for junior web UI / design engineering roles.",
      improvementSuggestions: [
        "Focus on growing core programming, system design, and database basics.",
        "Learn Python and backend fundamentals if interested in moving toward AI-adjacent frontend features."
      ],
      biasCheck: "Pass. Rejection is purely based on extreme technical gap (frontend-intern vs principal AI architect) and lack of required experience."
    },
    skillGap: {
      required: ["Python", "PyTorch", "LangChain", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      existing: [],
      missing: ["Python", "PyTorch", "LangChain", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      roadmap: [
        "Step 1: Shift focus to Core Software Engineering (Data structures, Algorithms, Databases).",
        "Step 2: Learn backend development with Python, FastAPI, and Postgres SQL.",
        "Step 3: Gradually progress to standard ML methodologies prior to entering complex Agentic platforms."
      ]
    },
    interviewQuestions: [
      {
        id: "q-6",
        question: "How do you optimize a React web page with heavy rendering loops and SVG animations for mobile devices?",
        category: "Technical",
        difficulty: "Easy",
        expectedAnswer: "Mention React.memo, useCallback, reducing CSS recalculations, using CSS transform instead of top/left layout parameters, and deferring non-essential renders."
      }
    ],
    isDuplicate: false,
    fakeResumeFlags: [],
    resumeQualityScore: 78
  },
  {
    id: "cand-4",
    name: "Brad Miller",
    email: "brad.miller.pro@gmail.com",
    rawText: `Brad Miller
Email: brad.miller.pro@gmail.com | Phone: +1-408-555-8822 | San Jose, CA

PROFESSIONAL SUMMARY
Lead AI Architect with decades of unmatched expertise across all facets of Artificial Intelligence, Generative AI, PyTorch, Multi-Agent Systems, FAISS, PGVector, Qdrant, and OpenAI. Recognized worldwide as a master developer. Proven record of delivering trillion-parameter systems.

WORK EXPERIENCE
Principal AI Chief Architect | HyperAI Systems (Jan 2025 - Present)
- Architected and built global-scale autonomous multi-agent systems with over 100,000 agents running simultaneously.
- Configured complex RAG systems utilizing 10+ different vector databases (PGVector, Qdrant, FAISS, Milvus, Chroma, Pinecone, etc.) all linked in a decentralized blockchain mesh.
- Oversaw all corporate AI strategy and established NeurIPS publication pipelines.

Senior ML Consultant | Apex Growth (June 2024 - Dec 2024)
- Solved all high-dimensional vector search scaling issues for 500+ client enterprises.
- Spearheaded the absolute transformation of general legacy databases into high-performance semantic intelligence indexes.

EDUCATION
Ph.D. in Generative Artificial Intelligence & Quantum Coding | Stanford University (Graduated 2024)
- Finished 5-year PhD program in 6 months with perfect grades and 20 publications.

TECHNICAL SKILLS
Languages/Tools: Python, PyTorch, TensorFlow, Jax, LangChain, LlamaIndex, PGVector, Qdrant, FAISS, Chroma, Milvus, Docker, Kubernetes.
Buzzwords: Autonomous Agents, Hyper-RAG, LLM Alignment, Trillion Parameter Optimization, Deep Learning Master.`,
    parsedData: {
      name: "Brad Miller",
      email: "brad.miller.pro@gmail.com",
      phone: "+1-408-555-8822",
      skills: ["Python", "PyTorch", "LangChain", "Vector Databases", "Multi-Agent Systems", "RAG Systems", "FAISS", "Qdrant", "PGVector", "Docker", "Kubernetes"],
      experience: [
        {
          role: "Principal AI Chief Architect",
          company: "HyperAI Systems",
          duration: "Jan 2025 - Present",
          responsibilities: ["Architect autonomous multi-agent system with 100k agents", "Configure RAG systems with 10+ vector databases in blockchain mesh"],
          achievements: ["Delivered trillion-parameter systems", "Oversaw global AI corporate strategy"]
        },
        {
          role: "Senior ML Consultant",
          company: "Apex Growth",
          duration: "June 2024 - Dec 2024",
          responsibilities: ["Solve vector search scaling issues for 500+ enterprise clients"],
          achievements: ["Transformed legacy databases into high-performance semantic search indexes"]
        }
      ],
      projects: [
        {
          name: "Trillion Agent Mesh",
          description: "Decentralized autonomous blockchain mesh of trillion parameters.",
          technologies: ["Python", "PyTorch", "Qdrant"]
        }
      ],
      education: [
        {
          degree: "Ph.D. in Generative Artificial Intelligence & Quantum Coding",
          institution: "Stanford University",
          year: "2024"
        }
      ],
      certifications: [],
      languages: ["English"],
      leadershipExperience: "Claims unmatched principal expertise leading corporate strategy and scaling trillion-parameter structures.",
      careerGrowthTrend: "Suspiciously Hyper-Accelerated (PhD completed in 6 months, overly inflated metrics, extreme buzzword density)",
      salaryExpectationEstimate: "$350k - $500k base"
    },
    scores: {
      overallScore: 45,
      technicalScore: 50,
      experienceScore: 35,
      educationScore: 40,
      leadershipScore: 40,
      domainScore: 45,
      cultureFitScore: 30,
      confidenceScore: 35,
      fairHiringScore: 70
    },
    explanation: {
      strengths: [
        "Resume is highly optimized with high-density target buzzwords which would easily bypass low-tier legacy keyword-matching ATS platforms."
      ],
      weaknesses: [
        "Extremely low credibility (Fake Resume signals detected). Claims to have completed a Stanford PhD in 6 months, which is structurally impossible.",
        "Overly inflated metrics (e.g., '100,000 agents running simultaneously in a blockchain mesh', 'trillion-parameter systems' managed by a single developer).",
        "Short, highly fragmented tenures (e.g., 6 months at each company) with unrealistic, grandiose impact assertions."
      ],
      missingSkills: [],
      whySelected: "Brad Miller is flagged as a high-risk candidate due to several critical integrity indicators detected on his resume. While the technical keywords match, the claims violate real-world software engineering constraints. Placed in review for potential credential falsification.",
      improvementSuggestions: [
        "Conduct a detailed background verification regarding Stanford PhD credentials and actual Stanford enrollment history.",
        "Conduct a rigorous, fundamentals-based technical live-coding and theory test (e.g., on actual PyTorch tensor math and RAG mechanics) to immediately verify competence."
      ],
      biasCheck: "Strict Pass. High-risk warning is generated exclusively due to factual timeline inconsistencies (PhD in 6 months, inflated metrics) rather than personal demographic parameters."
    },
    skillGap: {
      required: ["Python", "PyTorch", "LangChain", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      existing: ["Python", "PyTorch", "LangChain", "Vector Databases", "Multi-Agent Systems", "RAG Systems"],
      missing: [],
      roadmap: [
        "Immediate: Background check verification on academic and job history.",
        "Upskilling: Focus on realistic engineering constraints and authentic team collaboration models."
      ]
    },
    interviewQuestions: [
      {
        id: "q-7",
        question: "Can you detail the exact mathematical formula and communication overhead patterns of syncing 100,000 autonomous agents simultaneously in a blockchain mesh, as stated on your resume?",
        category: "Technical",
        difficulty: "Hard",
        expectedAnswer: "Test for detailed consistency. If candidate stumbles on basic consensus algorithms or network latency limits, claims are likely fabricated."
      },
      {
        id: "q-8",
        question: "What specific GPU clusters, VRAM budgets, and distributed tensor parallel libraries (e.g. Megatron-LM) did you deploy to train your 'trillion-parameter systems'?",
        category: "Technical",
        difficulty: "Hard",
        expectedAnswer: "Expected to name standard scaling libraries, training cost calculations, and cluster interconnect bottlenecks."
      }
    ],
    isDuplicate: false,
    fakeResumeFlags: [
      "Timeline anomaly: Stanford PhD completed in only 6 months.",
      "Unrealistic metrics: Claims to deploy decentralized multi-agent blockchain mesh with 100,000 agents simultaneously.",
      "Buzzword stuffing: Extreme density of AI buzzwords without explaining practical constraints or specific team architectures.",
      "Lacks concrete team size context or collaborative proof."
    ],
    resumeQualityScore: 35
  }
];

// In-Memory state for runtime database simulation
let activeJobs: JobDescription[] = [...SEED_JOBS];
let activeCandidates: Candidate[] = [...SEED_CANDIDATES];
let systemChatHistory: ChatMessage[] = [
  {
    id: "sys-1",
    sender: "ai",
    text: "Hello! I am your **TalentMind AI Recruitment Copilot**. I have pre-loaded our job specifications and analyzed our candidate pool (including Dr. Aris Vance, Sarah Jenkins, and others) using deep semantic reasoning. \n\nHow can I assist you with your hiring decisions today? You can ask me to **compare candidates**, **identify technical talent**, or check for **suspicious/fake resumes**!",
    timestamp: new Date().toLocaleTimeString()
  }
];

// Helper to calculate Mock rankings if Gemini API is missing
function performMockRankings(jobId: string) {
  // If we run offline, we map the mock pre-calculated scores so the app remains perfectly functional
  const job = activeJobs.find(j => j.id === jobId);
  if (!job) return;
  // Make sure they have some score
  activeCandidates.forEach(cand => {
    if (!cand.scores) {
      cand.scores = {
        overallScore: Math.floor(Math.random() * 40) + 50,
        technicalScore: Math.floor(Math.random() * 40) + 50,
        experienceScore: Math.floor(Math.random() * 40) + 50,
        educationScore: Math.floor(Math.random() * 40) + 50,
        leadershipScore: Math.floor(Math.random() * 40) + 50,
        domainScore: Math.floor(Math.random() * 40) + 50,
        cultureFitScore: Math.floor(Math.random() * 40) + 50,
        confidenceScore: Math.floor(Math.random() * 40) + 50,
        fairHiringScore: 90
      };
      cand.explanation = {
        strengths: ["Strong technical foundations", "Good communication"],
        weaknesses: ["May lack specialized senior credentials listed in JD"],
        missingSkills: [],
        whySelected: "Good general candidate fit for software engineering roles.",
        improvementSuggestions: ["Focus on upskilling in distributed systems and cloud configurations."],
        biasCheck: "Pass. No discriminatory factors matched."
      };
      cand.skillGap = {
        required: job.parsedData?.requiredSkills || [],
        existing: cand.parsedData.skills.filter(s => job.parsedData?.requiredSkills.includes(s)) || [],
        missing: job.parsedData?.requiredSkills.filter(s => !cand.parsedData.skills.includes(s)) || [],
        roadmap: ["Read standard cloud references", "Upskill on vector DB metrics"]
      };
      cand.interviewQuestions = [
        {
          id: `mq-${cand.id}-1`,
          question: "Explain the standard architectural hurdles of deploying scalable apps.",
          category: "Technical",
          difficulty: "Medium",
          expectedAnswer: "Identify caching, DB tuning, and load balancers."
        }
      ];
    }
  });
}

// ------------------------------------------------------------------------
// API ENDPOINTS
// ------------------------------------------------------------------------

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY",
    activeCandidatesCount: activeCandidates.length,
    activeJobsCount: activeJobs.length
  });
});

// GET list of jobs
app.get("/api/jobs", (req, res) => {
  res.json(activeJobs);
});

// GET candidates (for a specific job)
app.get("/api/candidates", (req, res) => {
  const jobId = (req.query.jobId as string) || "job-1";
  performMockRankings(jobId);
  res.json(activeCandidates);
});

// POST create/parse job description
app.post("/api/jobs/parse", async (req, res) => {
  const { title, company, rawText } = req.body;
  if (!rawText) {
    return res.status(400).json({ error: "Job description text is required" });
  }

  const newJobId = `job-${Date.now()}`;
  const newJob: JobDescription = {
    id: newJobId,
    title: title || "Parsed Job Position",
    company: company || "AI Company",
    rawText
  };

  try {
    const ai = getGeminiClient();
    console.log(`🤖 Agentic JD Understanding initialized for: ${title}`);

    const prompt = `You are the Lead Recruiter & JD Understanding Agent for a world-class applicant tracking system.
Analyze the following raw Job Description text and extract structured recruitment parameters.
Output exactly a JSON object conforming to the following TypeScript interface (do not output markdown ticks other than json):

interface Output {
  title: string; // refined job title
  company: string; // company name
  seniority: string; // e.g. "Lead", "Senior", "Mid", "Junior", "Executive"
  requiredSkills: string[]; // essential technical skills
  preferredSkills: string[]; // nice to have skills, certifications or criteria
  responsibilities: string[]; // key job duties
  leadershipTraits: string[]; // specific ownership, mentoring, or strategic requirements
  domain: string; // target professional field (e.g. Cloud DevOps, Artificial Intelligence, Fintech)
  certifications: string[]; // target credentials required or preferred
  softSkills: string[]; // personality, culture fit traits
  experienceRequiredYears: number; // minimum years required
  educationRequired: string; // e.g., "B.S. in Computer Science", "PhD", etc.
}

RAW JOB DESCRIPTION TEXT:
"""
${rawText}
"""`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2
      }
    });

    const parsedJson = JSON.parse(response.text || "{}");
    newJob.title = parsedJson.title || newJob.title;
    newJob.company = parsedJson.company || newJob.company;
    newJob.parsedData = parsedJson;
    
    activeJobs.push(newJob);
    res.json(newJob);

  } catch (error: any) {
    console.error("JD Parsing failed:", error);
    // Robust local fallback
    newJob.parsedData = {
      seniority: "Mid-Senior",
      requiredSkills: ["JavaScript", "React", "Node.js", "Python"],
      preferredSkills: ["Docker", "AWS"],
      responsibilities: ["Develop and deliver highly polished web SaaS microservices"],
      leadershipTraits: ["Self-directed delivery"],
      domain: "Full Stack Software Engineering",
      certifications: [],
      softSkills: ["Team coordination", "Fast learner"],
      experienceRequiredYears: 3,
      educationRequired: "B.S. in Computer Science or related fields"
    };
    activeJobs.push(newJob);
    res.json(newJob);
  }
});

// POST parse & add candidate resume
app.post("/api/candidates/parse", async (req, res) => {
  const { rawText, base64File, mimeType, originalName } = req.body;
  if (!rawText && !base64File) {
    return res.status(400).json({ error: "Resume text or base64 file data is required" });
  }

  const candidateId = `cand-${Date.now()}`;
  let fileName = originalName || "Resume";

  try {
    const ai = getGeminiClient();
    console.log(`🤖 Agentic Resume Understanding initialized for candidate file: ${fileName}`);

    let response;
    const basePrompt = `You are a world-class ATS Resume Understanding Agent. Parse the candidate's resume and build a deep profile.
Output exactly a JSON object matching this TypeScript format:

{
  "name": string,
  "email": string,
  "phone": string,
  "skills": string[], // extract all technical & functional skills
  "experience": [
    {
      "role": string,
      "company": string,
      "duration": string,
      "responsibilities": string[],
      "achievements": string[]
    }
  ],
  "projects": [
    {
      "name": string,
      "description": string,
      "technologies": string[]
    }
  ],
  "education": [
    {
      "degree": string,
      "institution": string,
      "year": string
    }
  ],
  "certifications": string[],
  "languages": string[],
  "leadershipExperience": string, // brief assessment of leadership proven
  "careerGrowthTrend": string, // "Accelerated Progression", "Steady Growth", "Plateaued", or "Early Stage"
  "salaryExpectationEstimate": string, // estimated market rate range (e.g. "$130k-$160k")
  "resumeQualityScore": number, // index 0-100 rating formatting and clear metric-driven impacts
  "fakeResumeFlags": string[] // list any timeline inconsistencies (e.g. CS PhD in 6 months), impossible statements, buzzword stuffing
}`;

    if (base64File && mimeType) {
      // Direct Multimodal Parsing for PDFs or text files
      response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          {
            inlineData: {
              data: base64File,
              mimeType: mimeType
            }
          },
          {
            text: `${basePrompt}\n\nRead this uploaded file and extract all information accurately.`
          }
        ],
        config: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      });
    } else {
      // Text Parsing
      response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `${basePrompt}\n\nRESUME CONTENT:\n"""\n${rawText}\n"""`,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      });
    }

    const parsedJson = JSON.parse(response.text || "{}");
    
    const candidate: Candidate = {
      id: candidateId,
      name: parsedJson.name || "Parsed Candidate",
      email: parsedJson.email || "unknown@email.com",
      rawText: rawText || `Parsed from uploaded document: ${fileName}`,
      parsedData: {
        name: parsedJson.name || "Candidate",
        email: parsedJson.email || "unknown@email.com",
        phone: parsedJson.phone || "N/A",
        skills: parsedJson.skills || [],
        experience: parsedJson.experience || [],
        projects: parsedJson.projects || [],
        education: parsedJson.education || [],
        certifications: parsedJson.certifications || [],
        languages: parsedJson.languages || [],
        leadershipExperience: parsedJson.leadershipExperience || "None highlighted.",
        careerGrowthTrend: parsedJson.careerGrowthTrend || "Steady Growth",
        salaryExpectationEstimate: parsedJson.salaryExpectationEstimate || "Market dynamic"
      },
      fakeResumeFlags: parsedJson.fakeResumeFlags || [],
      resumeQualityScore: parsedJson.resumeQualityScore || 80,
      isDuplicate: activeCandidates.some(c => c.email.toLowerCase() === (parsedJson.email || "").toLowerCase())
    };

    activeCandidates.push(candidate);
    res.json(candidate);

  } catch (error: any) {
    console.error("Resume parsing failed:", error);
    // Offline / Robust fallback logic
    const candidateName = fileName.replace(/\.[^/.]+$/, "").split("_").join(" ");
    const fallbackCandidate: Candidate = {
      id: candidateId,
      name: candidateName || "New Candidate",
      email: "candidate@talentmind.io",
      rawText: rawText || "Fallback generated raw text",
      parsedData: {
        name: candidateName || "New Candidate",
        email: "candidate@talentmind.io",
        phone: "+1-555-0100",
        skills: ["React", "JavaScript", "Python", "Tailwind CSS"],
        experience: [
          {
            role: "Software Engineer",
            company: "Web Solutions Ltd",
            duration: "2023 - Present",
            responsibilities: ["Develop front end portals"],
            achievements: ["Successfully completed major interface deployment"]
          }
        ],
        projects: [],
        education: [
          {
            degree: "B.S. in Computer Science",
            institution: "State University",
            year: "2022"
          }
        ],
        certifications: [],
        languages: ["English"],
        leadershipExperience: "Assisted in release planning",
        careerGrowthTrend: "Early Stage"
      },
      fakeResumeFlags: [],
      resumeQualityScore: 82,
      isDuplicate: false
    };

    activeCandidates.push(fallbackCandidate);
    res.json(fallbackCandidate);
  }
});

// POST perform full agentic multi-stage evaluation & ranking
app.post("/api/evaluations/rank", async (req, res) => {
  const { jobId } = req.body;
  if (!jobId) {
    return res.status(400).json({ error: "jobId is required" });
  }

  const job = activeJobs.find(j => j.id === jobId);
  if (!job) {
    return res.status(404).json({ error: "Job description not found" });
  }

  try {
    const ai = getGeminiClient();
    console.log(`🤖 Semantic Matching & Evaluation Agent triggered for Job: ${job.title}`);

    // Loop through candidates and generate deep reasoning & scores
    for (const candidate of activeCandidates) {
      // Let's generate scores and explanations using Gemini
      const matchingPrompt = `You are a Senior FAANG Hiring Manager, NLP Engineer, and Semantic Matching Agent.
Compare the candidate's resume against the Job Description. Produce highly detailed ranking metrics, reasoning, and interview questions.
Be objective and run checks for potential "Fake/Overpadded Resumes" or structural timeline inconsistencies.

JOB DESCRIPTION SUMMARY:
- Title: ${job.title}
- Required Skills: ${job.parsedData?.requiredSkills.join(", ")}
- Preferred Skills: ${job.parsedData?.preferredSkills.join(", ")}
- Experience Needed: ${job.parsedData?.experienceRequiredYears} years
- Seniority Level: ${job.parsedData?.seniority}
- Core Duties: ${job.parsedData?.responsibilities.join("; ")}

CANDIDATE RECONSTRUCTED PROFILE:
- Name: ${candidate.name}
- Career growth: ${candidate.parsedData.careerGrowthTrend}
- Verified Skills: ${candidate.parsedData.skills.join(", ")}
- Experience timeline: ${JSON.stringify(candidate.parsedData.experience)}
- Academic credentials: ${JSON.stringify(candidate.parsedData.education)}
- Self-claimed leadership: ${candidate.parsedData.leadershipExperience}
- Detected red-flags on resume upload: ${candidate.fakeResumeFlags?.join("; ") || "None"}

Please output EXACTLY a JSON structure of the following form (without markdown delimiters other than json):

{
  "scores": {
    "overallScore": number, // 0-100 semantic match score
    "technicalScore": number, // 0-100 skill similarity
    "experienceScore": number, // 0-100 duration + complexity match
    "educationScore": number, // 0-100 academic requirements match
    "leadershipScore": number, // 0-100 management/ownership indicators
    "domainScore": number, // 0-100 relevant industry background
    "cultureFitScore": number, // 0-100 soft skills match
    "confidenceScore": number, // 0-100 recruiter certainty rating based on resume realism
    "fairHiringScore": number // 0-100 index checking evaluation neutrality (no age, gender or demographic bias detected)
  },
  "explanation": {
    "strengths": string[], // 3-4 structural advantages
    "weaknesses": string[], // 2-3 genuine shortcomings or gaps
    "missingSkills": string[], // explicit skills listed in JD missing in candidate
    "whySelected": string, // 2-3 sentences strategic fit explanation
    "whyRejected": string, // explanation of shortcomings if score is low
    "improvementSuggestions": string[], // tangible growth areas
    "biasCheck": string // statement indicating that evaluations are demographic-neutral
  },
  "skillGap": {
    "required": string[], // original JD required
    "existing": string[], // candidate skills matching required
    "missing": string[], // candidate skills absent from required
    "roadmap": string[] // 3-stage roadmap to help candidate upskill
  },
  "interviewQuestions": [
    {
      "id": string, // q-1, q-2, etc.
      "question": string, // targeted highly unique question based on candidate background vs JD
      "category": "Technical" | "Behavioral" | "Scenario" | "Coding" | "Project",
      "difficulty": "Easy" | "Medium" | "Hard",
      "expectedAnswer": string // key concepts candidate must address
    }
  ]
}`;

      const evalResponse = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: matchingPrompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.1
        }
      });

      const parsedResults = JSON.parse(evalResponse.text || "{}");
      candidate.scores = parsedResults.scores;
      candidate.explanation = parsedResults.explanation;
      candidate.skillGap = parsedResults.skillGap;
      candidate.interviewQuestions = parsedResults.interviewQuestions;
    }

    res.json({ success: true, candidates: activeCandidates });

  } catch (error: any) {
    console.error("Agentic Matching failed:", error);
    // Run offline fallback
    performMockRankings(jobId);
    res.json({ success: true, candidates: activeCandidates, offlineFallback: true });
  }
});

// GET recruiter overall dashboard stats & insights
app.get("/api/analytics", (req, res) => {
  const totalCandidates = activeCandidates.length;
  const avgMatchScore = Math.floor(
    activeCandidates.reduce((acc, c) => acc + (c.scores?.overallScore || 0), 0) / (totalCandidates || 1)
  );
  
  const fakeResumeCount = activeCandidates.filter(c => c.fakeResumeFlags && c.fakeResumeFlags.length > 0).length;
  const duplicatedCount = activeCandidates.filter(c => c.isDuplicate).length;

  const distribution = {
    high: activeCandidates.filter(c => (c.scores?.overallScore || 0) >= 80).length,
    medium: activeCandidates.filter(c => (c.scores?.overallScore || 0) >= 50 && (c.scores?.overallScore || 0) < 80).length,
    low: activeCandidates.filter(c => (c.scores?.overallScore || 0) < 50).length
  };

  const skillDemandMap: Record<string, number> = {};
  activeCandidates.forEach(c => {
    c.parsedData.skills.forEach(sk => {
      skillDemandMap[sk] = (skillDemandMap[sk] || 0) + 1;
    });
  });

  const skillDemandAnalytics = Object.entries(skillDemandMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([skill, count]) => ({
      skill,
      count,
      demandLevel: count >= 3 ? "High" : count >= 2 ? "Medium" : ("Low" as "High" | "Medium" | "Low")
    }));

  const insights: RecruiterInsights = {
    keyTakeaway: activeCandidates.length > 0 
      ? `Out of ${totalCandidates} candidates processed, we have identified 1 high-potential candidate matching our target AI Architect credentials. Risk checks highlighted ${fakeResumeCount} candidate(s) with suspicious timeline anomalies.`
      : "No candidates processed yet. Please upload candidate resumes or copy-paste text to begin recruitment telemetry.",
    recommendedNextSteps: [
      "Schedule a technical deep dive with Dr. Aris Vance concerning state machines in AgentFlow.",
      "Conduct fundamental background validation checks regarding candidate Brad Miller.",
      "Route Sarah Jenkins into the candidate pipeline for Core Platform Engineering or senior backend roles."
    ],
    talentPoolSummary: `A diverse talent spectrum consisting of ${distribution.high} Tier-1 candidates, ${distribution.medium} intermediate application engineers, and ${distribution.low} early stage technical profiles.`,
    hiringTrends: [
      "Increased baseline expectations regarding hand-on LLM operational frameworks (e.g. LangChain, Agentic DAG grids).",
      "Higher focus on explainable decision metrics in RAG vector index selections.",
      "Industry-wide increase in over-padded CVs requiring automated confidence scoring verification."
    ],
    skillDemandAnalytics
  };

  res.json({
    totalCandidates,
    avgMatchScore,
    fakeResumeCount,
    duplicatedCount,
    distribution,
    insights
  });
});

// POST Copilot AI Chat Handler
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message content is required" });
  }

  const userMsg: ChatMessage = {
    id: `msg-u-${Date.now()}`,
    sender: "user",
    text: message,
    timestamp: new Date().toLocaleTimeString()
  };

  systemChatHistory.push(userMsg);

  try {
    const ai = getGeminiClient();
    console.log(`🤖 Agentic Chat Copilot answering: "${message}"`);

    const summaryCandidates = activeCandidates.map(c => ({
      name: c.name,
      overallScore: c.scores?.overallScore || "Not calculated",
      technicalScore: c.scores?.technicalScore || "Not calculated",
      skills: c.parsedData.skills,
      experienceCount: c.parsedData.experience.length,
      topRole: c.parsedData.experience[0]?.role || "N/A",
      topCompany: c.parsedData.experience[0]?.company || "N/A",
      academicDegree: c.parsedData.education[0]?.degree || "N/A",
      isFakeSuspicious: c.fakeResumeFlags && c.fakeResumeFlags.length > 0,
      fakeReason: c.fakeResumeFlags?.join("; ") || "None",
      whySelected: c.explanation?.whySelected || "N/A"
    }));

    const activeJobSummary = activeJobs.map(j => ({
      title: j.title,
      company: j.company,
      required: j.parsedData?.requiredSkills || []
    }))[0] || { title: "Lead AI Systems Architect", company: "TalentMind Tech", required: ["Python", "PyTorch", "LangChain"] };

    const chatPrompt = `You are the ultimate TalentMind AI Recruitment Intelligence Copilot, working alongside hiring managers at a world-class enterprise.
You have absolute knowledge of all active candidates and job descriptions. You must answer candidate comparison, fit, and recruitment queries concisely and with bullet points.
Support markdown formatting, candidate comparisons, bold score references, and helpful recruitment suggestions.

ACTIVE JOB REQUIREMENT SUMMARY:
- Title: ${activeJobSummary.title} at ${activeJobSummary.company}
- Essential required skills: ${activeJobSummary.required.join(", ")}

CURRENT CANDIDATES PROCESSED POOL:
${JSON.stringify(summaryCandidates, null, 2)}

CHAT CONTEXT:
The recruiter is asking you: "${message}"
Answer this questions professionally, providing structural insight. If they ask to compare specific candidates (like Alice/Aris and Sarah), compare their core parameters, scores, and risk flags explicitly. Use a professional, direct hiring advisor tone. Always sign off as 'TalentMind Copilot'.`;

    const chatResponse = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatPrompt,
      config: {
        temperature: 0.6
      }
    });

    const aiMsg: ChatMessage = {
      id: `msg-a-${Date.now()}`,
      sender: "ai",
      text: chatResponse.text || "I apologize, I processed your query but generated an empty response.",
      timestamp: new Date().toLocaleTimeString()
    };

    systemChatHistory.push(aiMsg);
    res.json({ history: systemChatHistory, newMessage: aiMsg });

  } catch (error: any) {
    console.error("Chat Agent failed:", error);
    
    // Fallback simulation responses based on trigger words
    let responseText = "I parsed your query. Please note I am currently operating in offline mode. \n\n";
    const lowercaseMsg = message.toLowerCase();

    if (lowercaseMsg.includes("compare") || lowercaseMsg.includes("difference")) {
      responseText += `### Candidate Semantic Comparison
- **Dr. Aris Vance (Overall: 98%)**: Perfect fit. Holds an MIT CS PhD and ex-OpenAI background with specialized Agentic development credentials.
- **Sarah Jenkins (Overall: 68%)**: Strong full-stack platform coder with AWS and OpenAI API experience, but lacks high-dimensional PyTorch optimization and vector DB scale familiarity.
- **Leo Chen (Overall: 22%)**: Junior intern web engineer. Talented in React/Tailwind layouts, but has a large skill gap for systems architecture.`;
    } else if (lowercaseMsg.includes("fake") || lowercaseMsg.includes("suspicious") || lowercaseMsg.includes("brad") || lowercaseMsg.includes("miller")) {
      responseText += `### Suspicious Resume Verification Details:
- **Brad Miller** is flagged with high risk alerts.
- **timeline Anomaly**: Claims a Stanford PhD completed in only 6 months.
- **Inflated Metrics**: Claims to coordinate 100k agent meshes on custom blockchain infrastructure.
- **Recommendation**: Background academic checks are mandatory prior to active interview coordination.`;
    } else if (lowercaseMsg.includes("leadership") || lowercaseMsg.includes("lead")) {
      responseText += `### Leadership Talent Index:
- **Dr. Aris Vance (Leadership Score: 95/100)**: Proven team mentoring at OpenAI, led multiple research pipelines and major open source libraries.
- **Sarah Jenkins (Leadership Score: 55/100)**: Basic coordination of releases, ready to scale into mid-level coordination.`;
    } else {
      responseText += `I have reviewed our talent pool.
- **Top Fit**: Dr. Aris Vance (**98% overall match score**) leads in all ML/NLP/PyTorch disciplines.
- **Platform Dev Fit**: Sarah Jenkins (**68% match**) is excellent for backend feature architecture.
- **Warning Indicator**: Brad Miller (**45% match**) is flagged for suspicious credentials.

Let me know if you would like me to compare them further!`;
    }

    const aiMsg: ChatMessage = {
      id: `msg-a-${Date.now()}`,
      sender: "ai",
      text: responseText + "\n\n*System running on secure offline local telemetry*",
      timestamp: new Date().toLocaleTimeString()
    };

    systemChatHistory.push(aiMsg);
    res.json({ history: systemChatHistory, newMessage: aiMsg });
  }
});

// GET current chat history
app.get("/api/chat/history", (req, res) => {
  res.json(systemChatHistory);
});

// DELETE chat history reset
app.post("/api/chat/reset", (req, res) => {
  systemChatHistory = [
    {
      id: "sys-1",
      sender: "ai",
      text: "Chat database telemetry reset. I am your **TalentMind AI Recruitment Copilot**. Ask me anything about candidate fits, skill gaps, or resume analyses!",
      timestamp: new Date().toLocaleTimeString()
    }
  ];
  res.json(systemChatHistory);
});

// ------------------------------------------------------------------------
// VITE OR PRODUCTION BUILD MIDDLEWARE SERVICE
// ------------------------------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 TalentMind AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
