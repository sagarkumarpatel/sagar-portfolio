import { Project, Experience, Education, Achievement, Skill } from './types';

export const personalInfo = {
  name: 'Sagar Kumar Patel',
  title: 'Full Stack Developer & AI Enthusiast',
  shortIntro: "I'm a Full-Stack Developer who enjoys solving complex problems and turning ideas into reliable, real-world applications. I focus on building secure, scalable systems and exploring how AI can make software smarter and more impactful.",
  email: 'sagarkumarpatel018@gmail.com',
  location: 'Coimbatore, India',
  resumeUrl: 'https://drive.google.com/file/d/1dOjvoDcdc2vHrb8sGHfI001kNu60mY0y/view?usp=drive_link',
  github: 'https://github.com/sagarkumarpatel',
  linkedin: 'https://www.linkedin.com/in/sagar-patel-8aa0b8324/',
  leetcode: 'https://leetcode.com/u/SagarPatel98212/',
  instagram: 'https://www.instagram.com/sagar1_xx?igsh=MXZwcHU3YmRjZGY3Zg==',
};

// Add codingStats here
export const codingStats = {
  leetcodeRating: 1928,
  leetcodeRank: 'Top 10%',
  leetcodeProblems: 700,  // Updated from 350 to 400
  skillrackRank: 9909,
  skillrackProblems: 1430,
  hackathonWins: 2,
  projectsCompleted: 10,
};

export const skills: Skill[] = [
  // Programming Languages
  { name: 'C/C++', category: 'languages' },
  { name: 'Java', category: 'languages' },
  { name: 'JavaScript', category: 'languages' },
  { name: 'Python', category: 'languages' },
  { name: 'TypeScript', category: 'languages' },
  { name: 'SQL', category: 'languages' },

  // Frontend
  { name: 'React.js', category: 'frontend' },
  { name: 'Next.js', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'Bootstrap', category: 'frontend' },

  // Backend
  { name: 'Node.js', category: 'backend' },
  { name: 'Express.js', category: 'backend' },
  { name: 'REST APIs', category: 'backend' },
  { name: 'GraphQL', category: 'backend' },
  { name: 'Prisma', category: 'backend' },
  { name: 'JWT', category: 'backend' },
  { name: 'Socket.io', category: 'backend' },
  { name: 'WebRTC', category: 'backend' },

  // Databases
  { name: 'MongoDB', category: 'databases' },
  { name: 'PostgreSQL', category: 'databases' },
  { name: 'MySQL', category: 'databases' },
  { name: 'Neon', category: 'databases' },

  // Tools
  { name: 'Git/GitHub', category: 'tools' },
  { name: 'Docker', category: 'tools' },
  { name: 'GitHub Actions', category: 'tools' },
  { name: 'AWS', category: 'tools' },
  { name: 'Postman', category: 'tools' },

  // Core CS
  { name: 'Data Structures & Algorithms', category: 'core' },
  { name: 'OOP', category: 'core' },
  { name: 'DBMS', category: 'core' },
  { name: 'Computer Networks', category: 'core' },
  { name: 'OS', category: 'core' },

  // AI and ML
  { name: 'GeminiAPI', category: 'aiml' },
  { name: 'GroqAPI', category: 'aiml' },
  { name: 'CrewAI', category: 'aiml' },
  { name: 'Agentic AI', category: 'aiml' },
  { name: 'Prompt Engineering', category: 'aiml' },
  { name: 'scikit-learn', category: 'aiml' },
  { name: 'XGBoost', category: 'aiml' },
  { name: 'SHAP', category: 'aiml' },
];

export const projects: Project[] = [
  {
    id: 'campusos',
    title: 'CampusOS',
    description: 'Campus placement platform with 9 API modules, 17 database models, and role-based access control',
    longDescription: 'Built a campus placement platform with 9 API modules, 17 database models, and role-based access control. Implemented JWT authentication, Google OAuth, and secure refresh-token rotation alongside mentorship and placement workflows.',
    techStack: ['Next.js', 'TypeScript', 'Express.js', 'Prisma', 'PostgreSQL'],
    features: [
      '9 API modules, 17 database models, and role-based access control',
      'JWT authentication, Google OAuth, and secure refresh-token rotation',
      'Mentorship and placement workflows with cloud uploads and CSV exports',
      'Automated testing with Vitest, Supertest, and Playwright (26 test cases/specs)'
    ],
    challenges: [
      'Designing role-based access control across 17 relational models',
      'Implementing secure refresh-token rotation with JWT and Google OAuth',
      'End-to-end automated testing across API and browser workflows'
    ],
    githubUrl: 'https://github.com/sagarkumarpatel/CampusOs.git',
    liveUrl: 'https://campus-os-sagar.vercel.app/',
    images: ['/projects/CampusOs.png'],
    year: 2026,
    category: 'fullstack'
  },
  {
    id: 'ridealert',
    title: 'RideAlert',
    description: 'On-device driver safety system detecting drowsiness and accidents using ML Kit and sensor fusion',
    longDescription: 'Built an on-device driver safety system detecting drowsiness and accidents using ML Kit and sensor fusion. Implemented offline telemetry sync with encrypted storage and GPS fallback, backed by a multi-tenant Socket.io backend and fleet dashboard.',
    techStack: ['Node.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'React', 'ML Kit', 'Kotlin', 'Android'],
    features: [
      'On-device drowsiness and accident detection using ML Kit and sensor fusion',
      'Offline telemetry sync with encrypted storage and GPS fallback',
      'Multi-tenant backend with JWT authentication and real-time Socket.io updates',
      'Fleet dashboard with live alerts, fatigue analytics, and incident mapping'
    ],
    challenges: [
      'Real-time on-device ML Kit inference combined with sensor fusion',
      'Reliable offline telemetry sync with encrypted local storage and GPS fallback',
      'Multi-tenant live alerting and incident mapping over Socket.io'
    ],
    githubUrl: 'https://github.com/sagarkumarpatel/RideAlert.git',
    liveUrl: 'https://ride-alert.vercel.app/login',
    images: ['/projects/RideAlert.png'],
    year: 2026,
    category: 'fullstack'
  },
  {
    id: 'contentforge-ai',
    title: 'ContentForge-AI',
    description: '8-agent AI content pipeline with tiered LLM routing, web research, and real-time log streaming',
    longDescription: 'Built an 8-agent AI content pipeline with tiered LLM routing and web research. Implemented real-time agent log streaming using FastAPI, SSE, and Next.js, resilient retry/rate-limit handling, and an approval-based publishing workflow with Discord integration.',
    techStack: ['Python', 'FastAPI', 'CrewAI', 'Next.js', 'TypeScript'],
    features: [
      '8-agent AI content pipeline with tiered LLM routing and web research',
      'Real-time agent log streaming using FastAPI, SSE, and Next.js',
      'Retry handling, rate-limit recovery, and malformed JSON parsing',
      'Approval-based publishing workflow with Discord integration and AI-generated cover images'
    ],
    challenges: [
      'Orchestrating an 8-agent pipeline with tiered LLM routing',
      'Streaming live agent logs reliably with FastAPI and Server-Sent Events',
      'Handling rate-limit recovery, retries, and malformed JSON outputs'
    ],
    githubUrl: 'https://github.com/sagarkumarpatel/ContentForge-AI.git',
    liveUrl: '#',
    images: [],
    year: 2025,
    category: 'ai'
  }
];

export const experiences: Experience[] = [
  {
    id: 'livora',
    title: 'Full Stack Developer Intern',
    company: 'Algo Tutor',
    project: 'Livora',
    location: 'Remote',
    startDate: '2026-05',
    endDate: '2026-06',
    current: false,
    description: [
      'Built a rental marketplace with transaction-safe bookings and double-booking prevention',
      'Integrated Razorpay payments with signature verification and booking lifecycle management',
      'Implemented multi-role JWT authorization, host data isolation, property mapping, and image uploads'
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Cloudinary'],
    githubUrl: 'https://github.com/sagarkumarpatel/Livora.git',
    liveUrl: 'https://livoraa-sagar.vercel.app/listings',
    images: ['/projects/Livora.png'],
    certificateImage: '/Intershipcertificate/intership.jpeg',
    certificateTitle: 'MERN Stack Internship with Capstone Project',
    certificateIssuer: 'Campus Aacharya'
  }
];

export const education: Education[] = [
  {
    id: 'college',
    degree: 'Bachelor of Engineering',
    institution: 'Sri Eshwar College of Engineering',
    location: 'Coimbatore, India',
    startDate: '2024',
    endDate: '2028',
    score: '8.52 CGPA',
    coursework: ['Data Structures', 'Algorithms', 'DBMS', 'Computer Networks', 'Operating Systems', 'Web Development']
  },
  {
    id: 'schooling-12',
    degree: 'Higher Secondary Education',
    institution: 'Alpine Secondary School',
    location: 'Nepal',
    startDate: '2021',
    endDate: '2023',
    // score: '73%',
    coursework: ['Physics', 'Chemistry', 'Mathematics', 'Biology']
  },
  {
    id: 'schooling-10',
    degree: 'Secondary Education',
    institution: 'Ideal Academy Pvt Ltd',
    location: 'Nepal',
    startDate: '2020',
    endDate: '2021',
    // score: '87.50%',
    coursework: ['Science', 'Mathematics', 'English', 'Social Studies']
  }
];

export const achievements: Achievement[] = [
  {
    id: 'iit-hyderabad',
    title: 'Winner - Tech Expo 2026',
    description: 'Secured Second place at IIT Hyderabad Tech Expo for innovative tech project',
    date: '2026',
    type: 'hackathon',
    image: '/achievements/Thrust_Expo.jpg',  // Add your photo/certificate image
    certificate: '/certificates/iit-hyderabad.pdf',  // Add PDF certificate if available
  },
  {
    id: 'aiml-hackathon',
    title: 'Winner - 5Hrs AIML Hackathon',
    description: 'First place at Sri Eshwar College of Engineering, Coimbatore',
    date: '2025',
    type: 'hackathon',
    image: '/achievements/AI&ML_Hackathon.jpg',  // Add your photo/certificate image
    certificate: '/certificates/aiml-hackathon.pdf',  // Add PDF certificate if available
  },
  {
    id: 'high-level-competition',
    title: 'Second Prize - National Level Hackathon',
    description: 'The Grand Legacy Awards 2026 (High Level Competition) at Sri Eshwar College of Engineering',
    date: '2026',
    type: 'award',
    image: '/achievements/High Level Competition.jpeg',
  },
  {
    id: 'adobe-hackathon',
    title: 'Adobe University Hackathon (Top 416 of 31,000+ teams)',
    description: 'Adobe | Cleared 2 rounds.',
    date: '2026',
    type: 'hackathon',
    image: '/achievements/Abobe.jpg',
  },
  {
    id: 'leetcode',
    title: 'LeetCode Rating 1928',
    description: 'Top 10% globally | 700+ problems solved',
    date: '2026',
    type: 'coding',
    link: 'https://leetcode.com/u/SagarPatel98212/',
    image: '/achievements/leetcode600.png',  // Screenshot of your LeetCode profile/stats
  },
  {
    id: 'skillrack',
    title: 'SkillRack Rank #9909',
    description: '1430+ problems solved',
    date: '2026',
    type: 'coding',
    image: '/achievements/SkillRack_profile.png',  // Screenshot of your SkillRack profile
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    description: 'Amazon Web Services (AWS) Certification',
    date: '2026',
    type: 'certification',
    image: '/achievements/aws-cloud-practitioner.png',
    certificate: '/certificates/AWS Certified Cloud Practitioner certificate.pdf',
    link: 'https://aws.amazon.com/verification',
  },
  {
    id: 'aws-solutions-architect',
    title: 'AWS Solutions Architect - Associate',
    description: 'AWS Training & Certification (SAA-C03)',
    date: '2026',
    type: 'certification',
    image: '/achievements/aws-solutions-architect.png',
    certificate: '/certificates/Aws Solution Architech.pdf',
  },
  {
    id: 'nptel-design-thinking',
    title: 'Design Thinking - A Primer (Elite)',
    description: 'NPTEL Online Certification · IIT Madras (83%)',
    date: '2026',
    type: 'certification',
    image: '/achievements/design-thinking.png',
    certificate: '/certificates/Design_Thinking.pdf',
  },
  {
    id: 'microsoft-generative-ai',
    title: 'Introduction to Generative AI & Agents',
    description: 'Microsoft Learn Certification',
    date: '2026',
    type: 'certification',
    image: '/achievements/microsoft-generative-ai.png',
    certificate: '/certificates/Generative_AI Microsoft.pdf',
    link: 'https://learn.microsoft.com/en-us/users/sagarkumarpatel-0890/achievements/print/vs3p6q9m',
  },
  {
    id: 'dsa-cert',
    title: 'DSA Using C/C++',
    description: 'Udemy Certification',
    date: '2025',
    type: 'certification',
    image: '/achievements/data_structure certipicate.jpg',  // Certificate image
    certificate: '/certificates/DATA_STRUCTURE CERTIPICATE.pdf',  // PDF certificate
  },
  {
    id: 'oracle-java',
    title: 'Java Oracle Badge',
    description: 'Oracle Certification',
    date: '2025',
    type: 'certification',
    image: '/achievements/Oracle.png',  // Badge screenshot
    certificate: '/certificates/oracle-java.pdf',  // PDF certificate
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=YOUR_BADGE_ID',  // Oracle badge link
  },
  {
    id: 'mysql-cert',
    title: 'MySQL (Easy/Intermediate)',
    description: 'HackerRank Certification',
    date: '2025',
    type: 'certification',
    image: '/achievements/Sql.png',  // Certificate screenshot
    certificate: '/certificates/sql_intermediate certificate.pdf',
    link: 'https://www.hackerrank.com/certificates/YOUR_CERTIFICATE_ID',  // HackerRank verification link
  },
];