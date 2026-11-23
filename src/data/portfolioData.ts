export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl: string;
  featured: boolean;
  visible: boolean;
  highlights?: string[];
  caseStudy?: {
    objective: string;
    localization: string;
    unreliableEstimate: string;
    reproductionCommand: string;
    reproductionNote: string;
    sourceUrl?: string;
    sourceLabel?: string;
  };
  accentColor?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: {
    name: string;
    icon?: string;
    color?: string;
  }[];
  tags?: string[];
}

export interface LeadershipRole {
  role: string;
  organization: string;
  period: string;
  description: string;
  achievements?: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    firstName: string;
    lastName: string;
    title: string;
    headline: string;
    university: string;
    department: string;
    domain: string;
    email: string;
    phone: string;
    location: string;
    bioIntro: string;
    bioDetailed: string;
    socials: {
      github: string;
      linkedin: string;
      twitter?: string;
      email: string;
    };
  };
  projects: Project[];
  skillCategories: SkillCategory[];
  leadership: LeadershipRole[];
  stats: {
    label: string;
    value: string;
  }[];
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Induru Adeesha",
    firstName: "Induru",
    lastName: "Adeesha",
    title: "Full-Stack & Embedded Systems Developer",
    headline: "Computer Science & Engineering Undergraduate | Full-Stack & Embedded Systems Developer",
    university: "University of Moratuwa",
    department: "Department of Computer Science & Engineering",
    domain: "induru.dev",
    email: "iadeeshawalliwala@gmail.com",
    phone: "+94 71 033 4085",
    location: "Colombo, Sri Lanka",
    bioIntro:
      "Driven by curiosity and a passion for engineering, I craft high-performance backends, intuitive digital interfaces, and intelligent autonomous systems. As a CSE student at University of Moratuwa, I bridge hardware and software.",
    bioDetailed:
      "The fusion of my passion for architectural clarity, low-level efficiency, and robust user experiences shapes how I build. From concurrency-safe distributed platforms to real-time PID robotics and custom FPGA processor design, I thrive where software intersects physical reality.",
    socials: {
      github: "https://github.com/Induru07",
      linkedin: "https://www.linkedin.com/in/induru-adeesha-walliwala",
      email: "mailto:iadeeshawalliwala@gmail.com",
    },
  },

  projects: [
    {
      id: "snip-me",
      title: "Snip Me",
      shortDescription: "Salon booking platform backend with concurrency-safe locking and transaction management.",
      fullDescription:
        "High-throughput appointment scheduling backend engineered with Java and Spring Boot. Features RESTful micro-controllers, pessimistic and optimistic locking strategies to eliminate double-booking in high-concurrency environments, and transactional consistency.",
      category: "Backend & Distributed Systems",
      tags: ["Java", "Spring Boot", "PostgreSQL", "REST APIs", "Transaction Management"],
      image: "/projects/snipme.svg",
      liveUrl: "https://snipme.induru.dev",
      githubUrl: "https://github.com/MDSCJ/SNIP_ME",
      featured: true,
      visible: true,
      highlights: [
        "Concurrency-safe repository locking avoiding race-condition double bookings",
        "Spring Security JWT authentication with granular role-based access control",
        "Optimized JPA queries with PostgreSQL indexing for rapid slot lookups",
      ],
      accentColor: "#f59e0b",
    },
    {
      id: "resqlink",
      title: "ResQLink",
      shortDescription: "Disaster supply and relief management platform with real-time incident coordination.",
      fullDescription:
        "End-to-end humanitarian disaster response management web platform built with Node.js, Express, JavaScript, and MongoDB. Streamlines critical supply allocation, volunteer dispatching, and emergency situational awareness during crises.",
      category: "Full-Stack & Cloud",
      tags: ["Node.js", "Express.js", "JavaScript", "MongoDB", "Real-time Alerts"],
      image: "/projects/resqlink.svg",
      liveUrl: "https://resqlink.induru.dev",
      githubUrl: "https://github.com/Induru07/ResQlink",
      featured: true,
      visible: true,
      highlights: [
        "Geospatial queries for locating nearest relief hubs and survivor supply needs",
        "Real-time resource allocation and automated dispatch management",
        "Responsive, high-contrast UI designed for field and emergency operation centers",
      ],
      accentColor: "#ef4444",
    },
    {
      id: "micromouse-robot",
      title: "Autonomous Micromouse Robot",
      shortDescription: "Custom maze-solving robot utilizing ESP32, MPU6050 gyroscope, and PID navigation.",
      fullDescription:
        "Engineered a high-speed autonomous maze-solving micromouse robot from scratch. Integrated an ESP32 microcontroller with an MPU6050 6-DOF IMU, DRV8833 dual motor driver, precision N20 encoder gearmotors, and custom IR optical wall sensor arrays.",
      category: "Robotics & Embedded Systems",
      tags: ["C++", "ESP32", "PlatformIO", "PID Control", "Hardware Interfacing"],
      image: "/projects/micromouse.svg",
      liveUrl: "https://micromouse.induru.dev",
      githubUrl: "https://github.com/Induru07/micromouse-robot",
      featured: true,
      visible: false,
      highlights: [
        "Closed-loop PID angular velocity and distance control using hardware encoder interrupts",
        "Floodfill maze solving algorithm with dynamic cost recalculation",
        "Custom power distribution and sensor breakout PCB design",
      ],
      accentColor: "#3b82f6",
    },
    {
      id: "amr-warehouse-sim",
      title: "AMR Warehouse Simulation",
      shortDescription: "PyBullet warehouse AMR that follows A* routes using encoder odometry, LiDAR particle-filter corrections, and reactive obstacle avoidance.",
      fullDescription:
        "A simulated Husky AMR navigates warehouse maps toward random goals or pick-and-drop targets. Its autonomy loop combines A* path planning, encoder odometry, LiDAR-based Monte Carlo localization, and reactive obstacle avoidance; robot-pose ground truth is reserved for simulated sensor generation, logging, and debug metrics rather than planning or control decisions.",
      category: "Simulation & Autonomous Systems",
      tags: ["Python", "PyBullet", "SLAM", "Particle Filter", "Sensor Fusion"],
      image: "/projects/amr.svg",
      liveUrl: "https://amr.induru.dev",
      githubUrl: "https://github.com/Induru07/pybulletLAb",
      featured: true,
      visible: true,
      highlights: [
        "A* planning on an inflated occupancy grid, with a raw-grid fallback when clearance inflation blocks a route",
        "Position-only particle-filter corrections gated by cluster confidence and agreement with encoder odometry",
        "Recovery via 1% random free-space particle injection and a 120-ray LiDAR sweep every fifth scan",
      ],
      caseStudy: {
        objective:
          "Move a differential-drive Husky through warehouse aisles to seeded random goals or queued pick-and-drop targets while following planned paths and reacting to walls and dynamic obstacles.",
        localization:
          "Each control cycle integrates left and right wheel-joint angles into differential-drive odometry. The same translation and rotation deltas predict 800 particles; a simulated LiDAR scan scores them, and the best-supported 1.5 m cluster provides a position correction. The controller follows its A* path from the corrected odometry pose and uses front, left, and right LiDAR sectors for reactive wall avoidance.",
        unreliableEstimate:
          "A particle-filter correction is rejected unless its best cluster holds more than 5% of the weight and lies within 5 m of odometry, so control falls back to encoder odometry instead of jumping to a weak or aliased mode. Recovery continues by replacing 1% of particles with random free-space samples and using a denser 120-ray LiDAR sweep every fifth scan.",
        reproductionCommand:
          "python -m lab4.main --map warehouse_small --nav --goal_random --humans 2 --direct --seed 42",
        reproductionNote:
          "Run from the repository root after installing NumPy, PyBullet, and Matplotlib. This is the repository's documented seeded, headless warehouse scenario.",
        sourceUrl:
          "https://github.com/Induru07/pybulletLAb/blob/master/lab4/agent.py#L264-L380",
        sourceLabel: "Inspect localization loop",
      },
      accentColor: "#10b981",
    },
    {
      id: "nanoprocessor",
      title: "4-bit NanoProcessor",
      shortDescription: "4-bit microprocessor architecture, instruction decoder, and ROM in VHDL.",
      fullDescription:
        "Designed and synthesized a multi-cycle 4-bit microprocessor architecture in VHDL using Xilinx Vivado. Built the ALU, 8x4 Register Bank, 3-bit Program Counter, Instruction Decoder, and Program ROM with dedicated display logic.",
      category: "Computer Architecture & Hardware",
      tags: ["VHDL", "Xilinx Vivado", "Digital Logic", "Computer Architecture", "RTL"],
      image: "/projects/nanoprocessor.svg",
      liveUrl: "https://nanoprocessor.induru.dev",
      githubUrl: "https://github.com/Induru07/CODD-Nanopeocessor-project",
      featured: false,
      visible: true,
      highlights: [
        "Complete RTL schematic synthesis and waveform behavioral simulation",
        "Hardware-level instruction decoding for arithmetic and conditional branching",
        "Optimized 7-segment display multiplexing for real-time register output",
      ],
      accentColor: "#8b5cf6",
    },
    {
      id: "agentrix-summarizer",
      title: "AgenTrix Clinical Summarizer",
      shortDescription: "AI-powered clinical report summarization tool built during AgenTrix 2026 AI Hackathon.",
      fullDescription:
        "Rapidly engineered during the intense 12-hour AgenTrix 2026 AI Hackathon. Converts dense, complex electronic health records and diagnostic laboratory reports into structured, actionable doctor summaries and patient-friendly explanations.",
      category: "AI & Applied Intelligence",
      tags: ["Python", "FastAPI", "React", "Medical NLP", "Hackathon Project"],
      image: "/projects/agentrix.svg",
      liveUrl: "https://agentrix.induru.dev",
      githubUrl: "https://github.com/Agentrix-ComES/AGENTRIX26-TEAM17-MaveRiX",
      featured: false,
      visible: true,
      highlights: [
        "12-hour rapid ideation, system design, and production deployment sprint",
        "Multi-agent prompt orchestration for clinical terminology extraction and validation",
        "Exportable PDF reports and interactive structured lab value visualizations",
      ],
      accentColor: "#06b6d4",
    },
  ],

  skillCategories: [
    {
      id: "backend-web",
      title: "Back-End & Distributed Systems",
      description: "Developing robust server-side logic, transactional databases, and REST APIs to power dynamic and scalable applications.",
      skills: [
        { name: "Java", color: "#f89820" },
        { name: "Spring Boot", color: "#6db33f" },
        { name: "Node.js", color: "#339933" },
        { name: "Express.js", color: "#ffffff" },
        { name: "JavaScript", color: "#f7df1e" },
        { name: "Python", color: "#3776ab" },
        { name: "REST APIs", color: "#009688" },
      ],
    },
    {
      id: "systems-embedded",
      title: "Systems, Embedded & Robotics",
      description: "Low-level hardware interfacing, microcontroller firmware, sensor fusion, and digital circuit synthesis.",
      skills: [
        { name: "C", color: "#a8b9cc" },
        { name: "C++", color: "#00599c" },
        { name: "ESP32", color: "#e7352f" },
        { name: "PlatformIO", color: "#f16429" },
        { name: "PyBullet", color: "#ff6f00" },
        { name: "SLAM / PID", color: "#10b981" },
        { name: "VHDL", color: "#00b4d8" },
        { name: "RISC-V Assembly", color: "#d90429" },
        { name: "Linux (Ubuntu)", color: "#e95420" },
      ],
    },
    {
      id: "databases",
      title: "Database Management",
      description: "Designing, indexing, and optimizing relational and document-based data models with ACID guarantees.",
      skills: [
        { name: "PostgreSQL", color: "#4169e1" },
        { name: "MySQL", color: "#4479a1" },
        { name: "MongoDB", color: "#47a248" },
        { name: "Redis", color: "#dc382d" },
      ],
    },
    {
      id: "tools-cloud",
      title: "Cloud & Developer Tooling",
      description: "Automated deployment, edge routing, hardware synthesis platforms, and collaborative Git workflows.",
      skills: [
        { name: "Git", color: "#f05032" },
        { name: "GitHub", color: "#ffffff" },
        { name: "Cloudflare Pages", color: "#f38020" },
        { name: "Cloudflare Tunnels", color: "#f48120" },
        { name: "Xilinx Vivado", color: "#b91c1c" },
        { name: "IntelliJ IDEA", color: "#fe315d" },
        { name: "VS Code", color: "#007acc" },
      ],
    },
    {
      id: "cs-concepts",
      title: "Core Computer Science Concepts",
      description: "Demonstrating a strong foundation in core computer science principles, system design, and algorithms.",
      skills: [],
      tags: [
        "Operating Systems",
        "Computer Networks",
        "Object-Oriented Programming",
        "Data Structures & Algorithms",
        "System Design",
        "Concurrency & Transactions",
        "Computer Architecture",
      ],
    },
    {
      id: "leadership-soft-skills",
      title: "Personal & Leadership Strengths",
      description: "Driving collaborative engineering efforts, organizing flagship university competitions, and problem solving.",
      skills: [],
      tags: [
        "Technical Leadership",
        "Problem Solving",
        "Event Organization",
        "Cross-functional Communication",
        "Time Management",
        "Logistics & Operations",
      ],
    },
  ],

  leadership: [
    {
      role: "Chairperson",
      organization: "RoboGames 2027 — Dept. of Computer Science & Engineering",
      period: "2026 – 2027",
      description:
        "Spearheading the premier annual robotics competition organized by the Department of Computer Science & Engineering, University of Moratuwa. Leading multidisciplinary teams across problem design, arena fabrication, sponsorship, and participant management.",
      achievements: [
        "Leading cross-functional executive committee of 40+ engineering undergraduates",
        "Directing technical challenge specification for autonomous robot navigation",
      ],
    },
    {
      role: "Events Committee Member",
      organization: "IEEE Student Branch, University of Moratuwa",
      period: "2025 – Present",
      description:
        "Actively contributing to planning and executing high-impact international and national student technical initiatives, workshops, and IEEE flagship congresses.",
      achievements: [
        "Co-organized technical workshops and industry speaker sessions for hundreds of students",
        "Facilitated volunteer coordination and live broadcast operations",
      ],
    },
    {
      role: "Logistics Committee Lead",
      organization: "MoraForesight 4.0 & MoraXtreme",
      period: "2024 – 2025",
      description:
        "Managed operational procurement, equipment distribution, venue scheduling, and real-time contingency logistics for university-wide flagship hackathons and competitive programming challenges.",
      achievements: [
        "Orchestrated seamless hardware and venue infrastructure for 500+ attendees",
        "Budgeted and allocated mission-critical resources without delays",
      ],
    },
  ],

  stats: [
    { label: "University", value: "UoM" },
    { label: "Degree Program", value: "BSc (Hons) CSE" },
    { label: "Core Focus", value: "Backend & Systems" },
    { label: "Location", value: "Moratuwa, LK" },
  ],
};

