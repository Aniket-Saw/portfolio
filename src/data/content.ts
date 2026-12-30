export const profile = {
  name: "Aniket Saw",
  role: "AI/ML Engineer & Data Scientist",
  taglines: [
    "AI/ML Engineer",
    "Data Scientist",
    "Full-Stack Builder",
  ],
  location: "Navi Mumbai, India",
  email: "aniketsaw3131@gmail.com",
  phone: "+91 8356943868",
  linkedin: "https://linkedin.com/in/aniket-saw",
  github: "https://github.com/Aniket-Saw",
  heroLine:
    "I build machine learning systems end to end — from raw signal to shipped product.",
  about: [
    "I'm a dual-degree student reading Data Science at IIT Madras and Electronics & Computer Science at VIT Mumbai, where I spend most of my time turning messy, high-stakes data into models that actually hold up in production.",
    "My work spans the full pipeline — cleaning and engineering features, training deep learning and classical ML models, and deploying them behind real APIs. I've applied this across biomedical signal classification, financial time-series forecasting, and applied LLM integration.",
    "Right now I'm deep in an EEG-based neurodegenerative disease classifier, fusing autoencoder embeddings with domain signal features across a hybrid deep learning architecture.",
  ],
} as const;

export type Project = {
  title: string;
  status?: string;
  stack: string[];
  bullets: string[];
  github?: string;
};

export const projects: Project[] = [
  {
    title: "GitHub Repository Code Chatter — RAG System",
    stack: ["RAG", "Gemini API", "ChromaDB", "AST Parsing", "Semantic Search"],
    bullets: [
      "Engineered a RAG-based system enabling natural-language querying of entire GitHub repositories (LLM / generative AI application).",
      "Built an AST-based chunking pipeline with Gemini embeddings and a ChromaDB vector store for semantic retrieval.",
      "Implemented multi-hop retrieval with the Gemini LLM API, grounding answers in source file and line references.",
    ],
    github: "https://github.com/Aniket-Saw",
  },
  {
    title: "Chest X-Ray Pneumonia Classification",
    stack: ["TensorFlow", "EfficientNetB0", "Transfer Learning", "Computer Vision"],
    bullets: [
      "Fine-tuned EfficientNetB0, achieving 88.4% accuracy, 97.4% pneumonia recall, and 0.968 AUC-ROC on a stratified test set.",
      "Handled 3:1 class imbalance with binary focal loss, transfer learning, and learning-rate scheduling.",
      "Validated predictions with Grad-CAM explainability; guarded against threshold overfitting and data leakage.",
    ],
    github: "https://github.com/Aniket-Saw",
  },
  {
    title: "AI-Enabled EEG Diagnostics (Group Project)",
    stack: ["Python", "PyTorch", "MNE-Python", "FastAPI", "React", "RAG", "XAI"],
    bullets: [
      "Processed 7,437 EEG recordings (unstructured signal data) using filtering, artifact screening, and signal segmentation pipelines.",
      "Developed EEGNet + PLV-informed Attention + BiLSTM deep learning models, achieving 68.54% accuracy.",
      "Deployed XAI, BM25 retrieval, and LLM-powered PDF reporting in an end-to-end EEG analysis platform.",
    ],
  },
  {
    title: "CamDrop (Digital Event Media Aggregator)",
    stack: ["Python", "FastAPI", "PWA", "PostgreSQL", "Supabase"],
    bullets: [
      "Architected an offline-first Progressive Web App (PWA) enabling gamified event photography via dynamic QR codes, bypassing native app installation.",
      "Engineered a FastAPI backend for PostgreSQL state management, dynamic routing, and automated background ZIP compilation of event media.",
      "Implemented local payload queuing using IndexedDB for zero-data-loss during network outages, synchronizing automatically to Supabase Storage upon reconnection.",
    ],
    github: "https://github.com/Aniket-Saw/CamDrop",
  },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "SDE Intern",
    org: "Ayritech",
    period: "June 2026 – August 2026",
    bullets: [
      "Developed an LLM-driven conversational avatar agent with real-time speech, emotion, gesture, and lip-sync, integrating LLM APIs from the backend.",
      "Built responsive UI and 3D avatar rendering with React Three Fiber and Three.js.",
    ],
  },
  {
    role: "Web Developer Intern",
    org: "Dattaram Foundation",
    period: "Dec 2025 – Feb 2026",
    bullets: [
      "Developed a full-stack SPA using React 18, TypeScript, Vite, Tailwind CSS, and Framer Motion.",
      "Architected a Supabase and PostgreSQL backend with secure user authentication and Role-Based Access Control (RBAC).",
      "Built an admin dashboard with Recharts (data visualization), React Query, and React Router.",
    ],
  },
];

export type Education = {
  school: string;
  degree: string;
  period: string;
  detail: string;
};

export const education: Education[] = [
  {
    school: "Indian Institute of Technology Madras",
    degree: "B.S. Data Science and Applications",
    period: "2024–2028",
    detail: "Diploma level · CGPA 7",
  },
  {
    school: "Vidyalankar Institute of Technology, Mumbai",
    degree: "B.Tech, Electronics & Computer Science",
    period: "2023–2027",
    detail: "Semester 6 · CGPA 9.41",
  },
  {
    school: "CBSE — 12th Boards",
    degree: "Central Board of Secondary Education",
    period: "Hazaribagh",
    detail: "Score: 88%",
  },
  {
    school: "D.Y. Patil Dnyan Pushpa Vidya Niketan",
    degree: "CBSE — 10th Boards",
    period: "Navi Mumbai",
    detail: "Score: 95.2%",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Machine Learning & Data Science",
    items: [
      "Python",
      "XGBoost",
      "Scikit-learn",
      "Random Forest",
      "Feature Engineering",
      "NLP (TF-IDF)",
      "Time-Series Forecasting",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Plotly",
      "Seaborn",
    ],
  },
  {
    group: "Deep Learning",
    items: ["TensorFlow", "LSTM", "Bidirectional LSTM", "Autoencoders", "Signal Processing"],
  },
  {
    group: "AI Integration",
    items: ["Google Gemini API", "Prompt Engineering", "LLM Integration"],
  },
  {
    group: "Backend & Deployment",
    items: ["FastAPI", "PostgreSQL", "Supabase", "Firebase", "Streamlit", "REST API Design"],
  },
  {
    group: "Languages & Tools",
    items: ["Python", "Java", "C", "Dart", "MATLAB", "Git/GitHub", "Vercel", "Render"],
  },
];
