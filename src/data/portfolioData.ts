export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  isCurrent?: boolean;
  description: string[];
  featuredWork?: {
    title: string;
    subtitle: string;
    pillars: {
      name: string;
      points: string[];
    }[];
    techStack: string[];
  };
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  company?: string;
  overview: string;
  problemSolved: string;
  contribution: string;
  architecture: string;
  technologies: string[];
  keyFeatures: string[];
  github?: string;
  demo?: string;
}

export interface IndependentProduct {
  id: string;
  title: string;
  category: string;
  description: string;
  mechanics: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  accentColor: string;
}

export const personalInfo = {
  name: 'Parv Sharma',
  title: 'Software Engineer | Backend & AI Engineer',
  tagline: 'Engineering scalable systems. Building intelligent products. Turning ideas into software.',
  supportingDescription:
    'I build reliable backend systems, high-performance APIs, and AI-powered applications using Java, Python, Spring Boot, and modern cloud technologies.',
  location: 'Noida, India',
  email: 'officialparvsharma@gmail.com',
  phone: '+91 88009 74466',
  github: 'https://github.com/realparv',
  linkedin: 'https://www.linkedin.com/in/realparv/',
  availability: 'Open to international & remote opportunities',
};

export const experiences: ExperienceItem[] = [
  {
    role: 'Software Engineer – Java Backend Developer',
    company: 'Indian Express',
    period: 'Present',
    isCurrent: true,
    description: [
      'Designed and built scalable Java Spring Boot backend APIs and multiple product features handling over 10M+ concurrency.',
      'Engineered multithreaded processing pipelines to handle concurrent feature execution, API latency tracking, and automated Email/Slack alerting.',
      'Architected backward-compatible API and system upgrades to ensure zero-disruption rollouts for existing consumers and clients.',
      'Implemented an Ad Injection Engine to dynamically manage and inject advertisements into application responses based on business requirements.',
      'Improved backend performance through API optimization, efficient database queries, and multithreaded processing.',
      'Implemented application monitoring and observability using Prometheus and Grafana to track latency, errors, throughput, and service health.',
      'Deployed and supported backend services on AWS, ensuring scalability, reliability, and Agile delivery.',
    ],
    featuredWork: {
      title: 'High-Concurrency Backend Platform, Monitoring & Ad Engine',
      subtitle: '10M+ concurrency backend APIs, backward-compatible system design, concurrent alerting, and dynamic ad orchestration',
      pillars: [
        {
          name: 'API Monitoring & Alerting',
          points: [
            'Backend monitoring architecture for latency and error detection',
            'Concurrent processing using Java multithreading',
            'Automated Email and Slack notifications for rapid incident response',
            'Prometheus metrics collection and Grafana dashboards',
          ],
        },
        {
          name: 'Ad Injection Engine',
          points: [
            'Dynamic advertisement insertion into backend responses',
            'Business-driven advertisement management and rule evaluation',
            'Performance-conscious implementation for high-throughput paths',
          ],
        },
      ],
      techStack: [
        'Java',
        'Spring Boot',
        'Microservices',
        'REST APIs',
        'Multithreading',
        'AWS',
        'Prometheus',
        'Grafana',
        'SQL',
        'Git',
      ],
    },
  },
  {
    role: 'Software Engineer',
    company: 'Samin Tekmindz India Pvt. Ltd.',
    period: 'February 2023 – 2025',
    description: [
      'Developed scalable backend services using Java and Spring Boot.',
      'Built dynamic and reusable React.js frontend components.',
      'Designed and optimized secure REST APIs.',
      'Implemented Kafka-based event streaming for asynchronous service communication.',
      'Improved database performance via indexing and query optimization.',
      'Containerized services using Docker and participated in Agile development and code reviews.',
    ],
  },
  {
    role: 'Intern',
    company: 'Brahmashira Astra Bharat Pvt. Ltd.',
    period: 'September 2022 – October 2022',
    description: [
      'Assisted in developing defense software modules.',
      'Worked on technical documentation and SDLC processes.',
      'Gained hands-on experience in enterprise-level systems.',
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Backend Engineering',
    description: 'Designing resilient APIs, microservices, and high-throughput server-side systems.',
    skills: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Microservices',
      'REST APIs',
      'Python',
      'FastAPI',
      'Django',
      'Node.js',
      'NestJS',
    ],
  },
  {
    title: 'AI Engineering & Integration',
    description: 'Building production LLM workflows, semantic search, and retrieval-augmented generation.',
    skills: [
      'Large Language Models',
      'OpenAI API',
      'Retrieval-Augmented Generation (RAG)',
      'LangChain',
      'Hugging Face',
      'FAISS',
      'ChromaDB',
      'Vector Databases',
      'Semantic Search',
      'AI API Integration',
    ],
  },
  {
    title: 'Frontend Engineering',
    description: 'Crafting responsive, type-safe, and maintainable user interfaces.',
    skills: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'Redux', 'Tailwind CSS', 'Material UI'],
  },
  {
    title: 'Databases',
    description: 'Schema design, indexing, caching, and full-text search optimization.',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'SQL'],
  },
  {
    title: 'Cloud & DevOps',
    description: 'Containerization, CI/CD pipelines, and cloud infrastructure.',
    skills: ['AWS (EC2, S3, RDS)', 'Docker', 'CI/CD', 'Jenkins', 'Kubernetes (Basic)', 'Git'],
  },
  {
    title: 'Monitoring & Observability',
    description: 'Tracking service health, latency, throughput, and automated alerting.',
    skills: [
      'Prometheus',
      'Grafana',
      'Application Monitoring',
      'Performance Monitoring',
      'Logging and Error Tracking',
    ],
  },
  {
    title: 'Engineering Concepts',
    description: 'Foundational computer science and distributed systems principles.',
    skills: [
      'Object-Oriented Programming',
      'Data Structures and Algorithms',
      'System Design',
      'Distributed Systems',
      'Multithreading',
      'Design Patterns',
      'Performance Optimization',
      'Database Optimization',
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'indian-express-backend-platform',
    title: 'High-Concurrency Backend Platform & APIs',
    company: 'Indian Express (Java Backend Engineer)',
    overview:
      'Production-grade Java Spring Boot backend APIs and multiple product features engineered to handle over 10M+ concurrency with backward-compatible system design, multithreaded execution, and real-time observability.',
    problemSolved:
      'Needed to scale backend APIs for 10M+ concurrent traffic, ship new product features without breaking existing clients, and gain real-time visibility into API latency and errors.',
    contribution:
      'Built high-concurrency REST APIs and backward-compatible system upgrades, implemented multithreaded feature processing and Email/Slack alerting, Prometheus/Grafana dashboards, and the dynamic Ad Injection Engine.',
    architecture:
      'Java Spring Boot microservices deployed on AWS with multithreaded worker pools, backward-compatible API contracts, Prometheus metric exporters, and Grafana visualization.',
    technologies: ['Java', 'Spring Boot', 'Multithreading', 'REST APIs', 'AWS', 'Prometheus', 'Grafana', 'SQL'],
    keyFeatures: [
      'Backend APIs & product features engineered for 10M+ concurrency',
      'Backward-compatible API and system architecture for safe rollouts',
      'Multithreaded feature execution, latency tracking & Email/Slack alerts',
      'Dynamic response-level Ad Injection Engine & Prometheus/Grafana observability',
    ],
  },
  {
    id: 'ev-charging',
    title: 'EV Charging Interoperability Platform',
    overview:
      'A distributed microservices platform enabling seamless EV charging station interoperability across networks using the Open Charge Point Interface (OCPI) protocol.',
    problemSolved:
      'Fragmented EV charging networks lacked standardized real-time communication for session management, tariff syncing, and station availability.',
    contribution:
      'Designed and implemented Spring Boot microservices, Kafka event-driven pipelines, and Elasticsearch-backed station discovery.',
    architecture:
      'Event-driven microservices communicating via Apache Kafka, with PostgreSQL for transactional state and Elasticsearch for fast geospatial/status queries.',
    technologies: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Elasticsearch', 'OCPI'],
    keyFeatures: [
      'OCPI protocol compliance for cross-network roaming',
      'Asynchronous event streaming with Apache Kafka',
      'Fast station search and status indexing via Elasticsearch',
      'Transactional reliability with PostgreSQL',
    ],
  },
  {
    id: 'ai-rag-assistant',
    title: 'AI Knowledge Assistant – RAG System',
    overview:
      'An intelligent document question-answering system powered by Retrieval-Augmented Generation (RAG) for accurate, context-aware responses.',
    problemSolved:
      'Generic LLMs hallucinate on private or domain-specific knowledge; this system grounds responses in verified ingested documents.',
    contribution:
      'Built the end-to-end Python/FastAPI backend, document chunking and embedding pipeline, vector store integration, and LLM orchestration.',
    architecture:
      'FastAPI service orchestrating document ingestion, Hugging Face / OpenAI embeddings, FAISS & ChromaDB vector retrieval, and LangChain prompt synthesis.',
    technologies: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'ChromaDB', 'Hugging Face', 'OpenAI API'],
    keyFeatures: [
      'Automated document ingestion and semantic chunking',
      'Dense vector embeddings and similarity search',
      'Context-aware LLM response generation',
      'Modular retrieval layer supporting FAISS and ChromaDB',
    ],
  },
  {
    id: 'solvex-assessment',
    title: 'SolveX Assessment Platform',
    overview:
      'A full-stack technical assessment and evaluation platform designed to streamline candidate testing and scoring.',
    problemSolved:
      'Manual technical screening is time-consuming and inconsistent; SolveX provides structured, automated assessment workflows.',
    contribution:
      'Developed RESTful backend APIs with Node.js and MongoDB alongside interactive React.js assessment interfaces.',
    architecture:
      'MERN-stack architecture with Node.js API layer, MongoDB document storage for assessments and submissions, and a responsive React.js client.',
    technologies: ['Node.js', 'React.js', 'MongoDB'],
    keyFeatures: [
      'Structured assessment creation and delivery',
      'Interactive candidate evaluation interface',
      'Persistent submission storage and tracking',
    ],
  },
  {
    id: 'tvs-motor-cms',
    title: 'TVS Motor CMS',
    overview:
      'An enterprise content management system built to manage digital assets, product content, and publishing workflows.',
    problemSolved:
      'Streamlined content updates and structured data management for enterprise teams.',
    contribution:
      'Built type-safe, modular React.js and TypeScript frontend components with centralized Redux state management.',
    architecture:
      'Component-driven React.js + TypeScript SPA with Redux for predictable state management and API integration.',
    technologies: ['React.js', 'TypeScript', 'Redux'],
    keyFeatures: [
      'Modular, type-safe UI components',
      'Centralized state management with Redux',
      'Structured content editing and publishing flows',
    ],
  },
];

export const independentProducts: IndependentProduct[] = [
  {
    id: 'armed-forces',
    title: 'Armed Forces',
    category: 'Tactical 3D FPS',
    description:
      'A browser-based 3D Tactical First-Person Shooter built for the web, featuring custom HUD typography, responsive controls, and real-time combat.',
    mechanics: ['First-person 3D movement & aiming', 'Tactical HUD & weapon mechanics', 'Browser-native WebGL rendering'],
    tech: ['TypeScript', 'WebGL / 3D', 'Vite', 'Vercel'],
    liveUrl: 'https://armedforces-parv.vercel.app/',
    image: '/images/armed-forces.jpg',
    accentColor: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30',
  },
  {
    id: 'chess-master',
    title: 'Chess Master',
    category: 'Cross-Platform Strategy',
    description:
      'A clean, cross-platform Chess web application built with React Native Web and Expo, delivering full board logic and responsive gameplay.',
    mechanics: ['Complete chess rules & move validation', 'Interactive board & piece movement', 'Cross-platform web layout'],
    tech: ['React Native Web', 'Expo', 'TypeScript', 'Vercel'],
    liveUrl: 'https://chessmaster-parv.vercel.app/',
    image: '/images/chess-master.jpg',
    accentColor: 'from-indigo-500/20 to-blue-500/10 border-indigo-500/30',
  },
  {
    id: 'area-rush',
    title: 'Area Rush',
    category: 'Arcade Territory Game',
    description:
      'A fast-paced browser arcade game integrated with the CrazyGames SDK v3, built for instant playability and smooth mobile/desktop controls.',
    mechanics: ['Fast-paced arcade territory gameplay', 'CrazyGames SDK v3 integration', 'Touch & desktop-ready controls'],
    tech: ['TypeScript', 'HTML5 Canvas', 'CrazyGames SDK', 'Vercel'],
    liveUrl: 'https://area-rush.vercel.app/',
    image: '/images/area-rush.jpg',
    accentColor: 'from-amber-500/20 to-orange-500/10 border-amber-500/30',
  },
  {
    id: 'fithub-gym-dashboard',
    title: 'FitHub Gym Dashboard',
    category: 'Full-Stack Web App',
    description:
      'A comprehensive dashboard for gym management, featuring member tracking, workout analytics, and financial overview.',
    mechanics: ['Member management & attendance tracking', 'Workout & engagement analytics', 'Financial & subscription overview'],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/realparv/fithub-gym-dashboard',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    accentColor: 'from-rose-500/20 to-pink-500/10 border-rose-500/30',
  },
];
