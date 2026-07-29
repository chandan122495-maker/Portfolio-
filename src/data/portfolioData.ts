export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI' | 'Full Stack' | 'Systems' | 'Frontend';
  description: string;
  fullDescription: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  metrics: string[];
  keyFeatures: string[];
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: { name: string; level: number; highlight?: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  description: string[];
  technologies: string[];
  metrics: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  credentialUrl: string;
  skillsCovered: string[];
}

export interface Article {
  id: string;
  title: string;
  snippet: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  url?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Chandan S",
    roles: ["AI Engineer", "Full Stack Developer", "Systems Researcher", "UI/UX Craftsman"],
    tagline: "Engineering intelligent systems and high-performance editorial web experiences with extreme attention to detail.",
    bioShort: "I am a multi-disciplinary software engineer specializing in large-scale AI applications, real-time distributed systems, and hyper-minimal visual interfaces.",
    bioLong: [
      "With over 6 years of experience bridging software engineering, deep learning, and visual design, I construct digital products that are both technically sophisticated and visually memorable.",
      "My philosophy centers around radical minimalism: maximizing signal while eliminating clutter. Whether crafting low-latency Neural Network APIs or engineering fluid micro-interactions, I treat code and design as equal disciplines."
    ],
    location: "San Francisco, CA • Available Worldwide",
    availability: "Available for select advisory & high-impact contracts",
    email: "chandan.s@antigravity.dev",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    stats: [
      { label: "Years Experience", value: "6+" },
      { label: "Production Apps", value: "34+" },
      { label: "AI Models Deployed", value: "18" },
      { label: "Open Source Stars", value: "4.2k" },
    ],
    values: [
      { title: "Precision over Speed", desc: "Crafting clean, well-architected solutions that withstand scale rather than shipping unoptimized code." },
      { title: "Radical Simplicity", desc: "Stripping away unnecessary decoration to highlight pure typography, motion, and hierarchy." },
      { title: "End-to-End Ownership", desc: "Navigating seamlessly from low-level CUDA algorithms down to zero-layout-shift UI frontend components." }
    ],
    education: [
      { degree: "M.S. Computer Science & Artificial Intelligence", school: "Stanford University", year: "2020 - 2022" },
      { degree: "B.S. Software Engineering (Honors)", school: "UC Berkeley", year: "2016 - 2020" }
    ]
  },

  skills: [
    {
      category: "Artificial Intelligence",
      icon: "Cpu",
      skills: [
        { name: "PyTorch & TensorFlow", level: 95, highlight: "Primary ML Framework" },
        { name: "LLM Fine-Tuning & RAG", level: 92, highlight: "PEFT / LLaMA / LangChain" },
        { name: "Transformers & HuggingFace", level: 90 },
        { name: "Computer Vision (OpenCV/YOLO)", level: 88 }
      ]
    },
    {
      category: "Frontend & UI Engineering",
      icon: "Layout",
      skills: [
        { name: "React & Next.js", level: 98, highlight: "Mastery" },
        { name: "TypeScript", level: 96 },
        { name: "Tailwind CSS & Styling", level: 95 },
        { name: "Framer Motion & GSAP", level: 92 }
      ]
    },
    {
      category: "Backend & Systems",
      icon: "Server",
      skills: [
        { name: "Node.js & Express", level: 94 },
        { name: "Python (FastAPI & Django)", level: 95 },
        { name: "Go (Golang)", level: 85, highlight: "Microservices" },
        { name: "REST & GraphQL & gRPC", level: 90 }
      ]
    },
    {
      category: "Cloud & DevOps",
      icon: "Cloud",
      skills: [
        { name: "Docker & Kubernetes", level: 90 },
        { name: "AWS & Vercel Infrastructure", level: 92 },
        { name: "CI/CD (GitHub Actions)", level: 94 },
        { name: "Terraform", level: 82 }
      ]
    },
    {
      category: "Databases & Storage",
      icon: "Database",
      skills: [
        { name: "PostgreSQL & Prisma", level: 94 },
        { name: "Vector DBs (Pinecone, Qdrant)", level: 90 },
        { name: "Redis Caching", level: 92 },
        { name: "MongoDB & Supabase", level: 88 }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "neural-studio",
      title: "Synthetix AI Studio",
      subtitle: "Next-gen generative UI & multi-agent workflow canvas",
      category: "AI",
      description: "An enterprise generative node-graph platform allowing developers to chain LLMs, vision models, and custom APIs visually.",
      fullDescription: "Synthetix AI Studio is an editorial, high-performance node canvas designed for AI pipeline orchestration. Built with Next.js, WebGL shaders, and WebSockets, it streams token outputs in sub-15ms latencies across distributed clusters.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
      tags: ["React", "TypeScript", "PyTorch", "Tailwind CSS", "Framer Motion", "WebSockets"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true,
      metrics: ["15ms Streaming Latency", "12k Monthly Active Engineers", "4.9/5 Rating"],
      keyFeatures: [
        "Real-time visual node graph builder with WebGL hardware acceleration",
        "Multi-model model streaming with automatic prompt routing",
        "Export pipelines as clean TypeScript SDKs"
      ]
    },
    {
      id: "hyper-vector",
      title: "VectoraDB Core",
      subtitle: "Ultra-fast embedded vector database for edge AI",
      category: "Systems",
      description: "A Rust-powered high-density vector search engine achieving sub-millisecond nearest neighbor queries.",
      fullDescription: "VectoraDB is designed for memory-constrained edge hardware. Incorporating HNSW indexing algorithms and SIMD instruction sets, it delivers 100k+ QPS with zero garbage collection overhead.",
      image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80",
      tags: ["Rust", "C++", "Python", "gRPC", "Docker"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true,
      metrics: ["0.8ms Query Latency", "100k+ QPS Benchmark", "Zero Overhead"],
      keyFeatures: [
        "Hardware-accelerated SIMD vector multiplication",
        "Dynamic indexing with live updates without read blocking",
        "Embedded Python and Node.js bindings"
      ]
    },
    {
      id: "duochrome-design-system",
      title: "Minimalis UI Kit",
      subtitle: "A modern duochrome component system for Next.js",
      category: "Frontend",
      description: "Accessible, zero-runtime CSS theme engine with magnetic cursor support and editorial typography layouts.",
      fullDescription: "Built for founders and design-obsessed engineers, Minimalis UI offers 40+ WCAG AAA compliant React components engineered specifically for dark mode and monochrome visual hierarchies.",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
      tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Storybook"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true,
      metrics: ["100/100 Lighthouse Score", "3.1k Downloads/mo", "WCAG AAA"],
      keyFeatures: [
        "Automatic layout morphing animations with Framer Motion",
        "Fluid responsive typography hierarchy generator",
        "Integrated custom magnetic cursor tracking"
      ]
    },
    {
      id: "omni-commerce",
      title: "Kuro Editorial Storefront",
      subtitle: "Headless luxury e-commerce engine with 3D product previews",
      category: "Full Stack",
      description: "Ultra-responsive e-commerce platform with WebGL product interaction and instant multi-currency checkout.",
      fullDescription: "Kuro combines Stripe financial primitives, Shopify GraphQL headless APIs, and Three.js 3D model rendering into a seamless shopping experience.",
      image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80",
      tags: ["Next.js", "Three.js", "Stripe API", "GraphQL", "Tailwind CSS"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: false,
      metrics: ["99.99% Uptime", "< 0.4s Page Load", "$2.4M Volume Processed"],
      keyFeatures: [
        "Real-time 3D product customization and lighting controls",
        "Optimistic cart updates with zero layout shifts",
        "Automated multi-currency rate calculation"
      ]
    }
  ] as Project[],

  experience: [
    {
      id: "exp-1",
      role: "Lead AI Systems Architect",
      company: "Aether AI Labs",
      period: "2023 - Present",
      location: "San Francisco, CA",
      type: "Full-time",
      description: [
        "Architected distributed LLM serving infrastructure processing 40M daily API calls with 99.98% reliability.",
        "Pioneered speculative decoding algorithms that reduced GPU inference costs by 34%.",
        "Mentored a team of 8 machine learning and full-stack software engineers."
      ],
      technologies: ["PyTorch", "Kubernetes", "Next.js", "FastAPI", "Redis"],
      metrics: "Reduced inference latency by 42%"
    },
    {
      id: "exp-2",
      role: "Senior Full Stack Engineer",
      company: "Linearis Interactive",
      period: "2021 - 2023",
      location: "Remote",
      type: "Full-time",
      description: [
        "Designed and implemented high-frequency real-time collaboration canvas using WebSockets and CRDTs.",
        "Created custom Framer Motion design component library adopted across 14 internal product suites.",
        "Optimized frontend bundle sizes by 58%, elevating Lighthouse scores to 99+."
      ],
      technologies: ["React", "TypeScript", "Tailwind CSS", "WebSockets", "Go"],
      metrics: "Boosted user session retention by 28%"
    },
    {
      id: "exp-3",
      role: "Software Engineer - AI Research",
      company: "Neuronix Systems",
      period: "2020 - 2021",
      location: "Palo Alto, CA",
      type: "Full-time",
      description: [
        "Developed automated data pipelines for computer vision model training across 500+ GPU nodes.",
        "Built internal model monitoring web dashboards with real-time drift alerts."
      ],
      technologies: ["Python", "TensorFlow", "Docker", "PostgreSQL", "React"],
      metrics: "Automated 80% of dataset preprocessing"
    }
  ] as ExperienceItem[],

  certifications: [
    {
      id: "cert-1",
      title: "AWS Certified Solutions Architect – Professional",
      issuer: "Amazon Web Services",
      date: "2024",
      badge: "AWS SAP-C02",
      credentialUrl: "https://aws.amazon.com",
      skillsCovered: ["Cloud Architecture", "Distributed Infrastructure", "Security & IAM"]
    },
    {
      id: "cert-2",
      title: "TensorFlow & PyTorch Deep Learning Specialist",
      issuer: "DeepLearning.AI",
      date: "2023",
      badge: "DL-SPECIALIST",
      credentialUrl: "https://deeplearning.ai",
      skillsCovered: ["Transformer Models", "Convolutional Networks", "Reinforcement Learning"]
    },
    {
      id: "cert-3",
      title: "Certified Kubernetes Application Developer (CKAD)",
      issuer: "Linux Foundation",
      date: "2023",
      badge: "CKAD-LF",
      credentialUrl: "https://linuxfoundation.org",
      skillsCovered: ["Container Orchestration", "Microservice Deployment", "Helm Charts"]
    }
  ] as Certification[],

  articles: [
    {
      id: "art-1",
      title: "Designing Hyper-Minimal Interfaces: The Duochrome Philosophy",
      snippet: "Why eliminating visual clutter and relying on editorial typography increases developer conversion and cognitive focus.",
      content: "In modern software design, color is often misused as a crutch for visual hierarchy. When you constrain your palette strictly to black, white, and a single precise accent, typography and spatial geometry take center stage...",
      date: "May 14, 2026",
      readTime: "6 min read",
      tags: ["Design Systems", "UI/UX", "Typography"]
    },
    {
      id: "art-2",
      title: "Sub-10ms LLM Streaming with Next.js and Edge WebSockets",
      snippet: "A practical technical breakdown of streaming tokens directly to canvas nodes without layout jitter.",
      content: "Latency is the single most critical factor in AI application user experience. When users wait for model responses, every millisecond of delay erodes confidence. In this paper, we explore how edge computing and WebSockets yield instantaneous token feedback...",
      date: "Apr 02, 2026",
      readTime: "9 min read",
      tags: ["AI Engineering", "Next.js", "WebSockets"]
    },
    {
      id: "art-3",
      title: "Building Micro-Interactions with Framer Motion and Magnetic Physics",
      snippet: "How to craft realistic cursor attraction and fluid hover states that make digital interfaces feel physical.",
      content: "Micro-interactions are the subtle feedback loops that communicate state changes to users. By combining Spring physics with mouse coordinate tracking, we can create buttons that magnetically pull towards the user's cursor...",
      date: "Feb 18, 2026",
      readTime: "5 min read",
      tags: ["Framer Motion", "Animation", "Frontend"]
    }
  ] as Article[],

  testimonials: [
    {
      id: "test-1",
      quote: "Alex delivered an AI web interface that blew our board away. The attention to typography, micro-interactions, and sub-second load performance set a new benchmark for our company.",
      author: "Elena Rostova",
      role: "VP of Product",
      company: "Vanguard Tech",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: "test-2",
      quote: "Rarely do you find an engineer who can write complex CUDA / PyTorch code while simultaneously designing world-class, Awwwards-worthy user interfaces. Alex is that rare 1%.",
      author: "Marcus Chen",
      role: "Founder & CEO",
      company: "Aether AI",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: "test-3",
      quote: "The duochrome design system Alex created transformed our product ecosystem. Performance scores soared to 100/100 and developer onboarding time dropped by half.",
      author: "Sarah Jenkins",
      role: "Design Director",
      company: "Linearis Studio",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
    }
  ] as Testimonial[]
};
