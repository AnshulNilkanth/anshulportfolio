export const PROFILE = {
  name: 'Anshul Nilkanth',
  initials: 'AN',
  role: 'Software Developer',
  subRoles: ['Java Backend Developer', 'Full Stack Developer'],
  location: 'Kolhapur, Maharashtra, India',
  availability: 'Open to Software Developer Opportunities',
  headline: 'Building useful things with code.',
  heroIntro:
    'Fresh graduate and PG-DAC trainee crafting reliable Java & Spring Boot backends, well-structured REST APIs, and responsive full-stack web applications with React and PostgreSQL.',
  githubProfile: 'https://github.com/AnshulNilkanth',
  githubRepo: 'https://github.com/AnshulNilkanth/reownix',
  linkedin: 'https://www.linkedin.com/in/anshulnilkanth',
  linkedinLabel: 'in/anshulnilkanth',
  email: 'anshulnilkanth27@gmail.com',
  phone: '+91 7620787678',
  phoneHref: 'tel:+917620787678',
  avatar: '/images/profile.jpg',
  languages: ['English', 'Hindi', 'Marathi'],
  // Real resume PDF stored at public/resume/Anshul_Nilkanth_Resume.pdf
  resumePath: '/resume/Anshul_Nilkanth_Resume.pdf',
  resumeFileName: 'Anshul_Nilkanth_Resume.pdf',
};

export const ABOUT = {
  paragraphs: [
    'I am a software developer focused on writing clean, dependable code across the backend and frontend. My core strength lies in Java and Spring Boot — designing layered REST APIs with Controller–Service–Repository architecture, securing endpoints with JWT authentication, and modeling relational schemas in PostgreSQL and MySQL using Hibernate and Spring Data JPA.',
    'Beyond backend APIs, I enjoy bringing systems together end to end: connecting real-time WebSocket flows, integrating cloud storage and third-party services, and building responsive user interfaces with React.js. Working through academic projects and PG-DAC has sharpened how I break down requirements, debug concurrency and data issues, and ship features thoughtfully.',
    'I value continuous learning, clear engineering fundamentals, and practical problem-solving. Lately, I am also exploring Generative AI tooling and how modern AI capabilities can integrate cleanly into everyday software applications.',
  ],
  pillars: [
    {
      title: 'Backend Engineering',
      description:
        'Structured Spring Boot & ASP.NET Core services, clean REST contracts, JWT security, and validation.',
    },
    {
      title: 'Data & Persistence',
      description:
        'Relational schema design, JPA Specifications, transactional integrity, and pessimistic locking in PostgreSQL & MySQL.',
    },
    {
      title: 'Full-Stack Delivery',
      description:
        'Responsive React.js interfaces connected to REST and STOMP/WebSocket APIs for smooth user experiences.',
    },
    {
      title: 'Growth & GenAI',
      description:
        'Strong problem-solving habits with ongoing curiosity around Generative AI and modern developer workflows.',
    },
  ],
};

export const ACHIEVEMENTS = [
  {
    title: 'West-Zone Chess Tournament',
    detail: 'Represented at a regional competitive level.',
  },
  {
    title: 'Ashvamedh Chess Tournament',
    detail: 'Competed in tournament play, sharpening strategic and analytical thinking.',
  },
];

export const EDUCATION = [
  {
    degree: 'PG-DAC',
    institution: 'CDAC ACTS, Pune',
    year: '2026',
    score: '71%',
    result: 'Pass',
    detail: 'Post Graduate Diploma in Advanced Computing',
  },
  {
    degree: 'B.Tech – Information Technology',
    institution: 'Dr. J.J. Magdum College of Engineering',
    board: 'Shivaji University',
    year: '2025',
    score: '74.48%',
    result: 'First Class',
    detail: 'Bachelor of Technology in Information Technology',
  },
  {
    degree: 'Class XII',
    institution: 'S.M. Lohia Jr. College',
    board: 'MSBSHSE',
    year: '2021',
    score: '75.00%',
    result: 'First Class',
    detail: 'Higher Secondary Certificate',
  },
  {
    degree: 'Class X',
    institution: 'Adarsh Prashala',
    board: 'MSBSHSE',
    year: '2019',
    score: '76.20%',
    result: 'First Class',
    detail: 'Secondary School Certificate',
  },
];

export const FEATURED_PROJECT = {
  badge: 'Featured Full-Stack Project',
  title: 'ReOwnIX',
  subtitle: 'Second-Hand Goods Marketplace & Live Auction Platform',
  repoUrl: 'https://github.com/AnshulNilkanth/reownix',
  summary:
    'A full-stack peer-to-peer marketplace where users list pre-owned products, negotiate via price offers, message sellers in real time, leave ratings, and compete in timed live auctions backed by Spring Boot, PostgreSQL, WebSockets, and React.',
  stackGroups: [
    {
      label: 'Backend',
      items: [
        'Java 21',
        'Spring Boot 3.4',
        'Spring Security',
        'JWT (JJWT)',
        'Spring Data JPA',
        'Hibernate',
        'WebSocket / STOMP',
        'PostgreSQL',
        'Cloudinary',
        'Swagger / OpenAPI',
        'Maven',
      ],
    },
    {
      label: 'Frontend',
      items: [
        'React 19',
        'Vite 8',
        'Material UI 9',
        'React Router 7',
        'Axios',
        'STOMP.js + SockJS',
        'Recharts',
        'React Hook Form + Yup',
        'Framer Motion',
      ],
    },
  ],
  metrics: [
    { value: '8', label: 'Backend Modules' },
    { value: '13', label: 'REST & WS Controllers' },
    { value: '5s', label: 'Auction Scheduler Tick' },
    { value: 'JWT', label: 'RBAC (User / Admin)' },
  ],
  highlights: [
    {
      title: 'Concurrency-Safe Live Bidding',
      description:
        'Uses JPA PESSIMISTIC_WRITE row locking (findWithLockById) inside transactional bid placement to prevent race conditions under simultaneous bids, paired with minimum increment checks, self-bid blocking, and a JMeter stress-test plan.',
    },
    {
      title: 'Anti-Sniping & Scheduled Lifecycle',
      description:
        'Automatically extends active auctions by 2 minutes (capped by maxEndTime) when a bid lands in the final 2 minutes. A @Scheduled task activates upcoming auctions, ends expired ones, declares winners, persists AuctionEvent logs, and broadcasts real-time updates.',
    },
    {
      title: 'Dynamic Filtering & Cloud Media',
      description:
        'Implements Spring Data JPA Specifications for multi-criteria product discovery (category, brand, condition, listing type, price range, and keyword search) with pagination, join fetches, and Cloudinary image uploads.',
    },
    {
      title: 'Security & Real-Time Safeguards',
      description:
        'Stateless JWT authentication with USER and ADMIN role-based access control, Swagger/OpenAPI documentation, and a database re-check of user status during bids so suspended users cannot place bids over stale WebSocket sessions.',
    },
    {
      title: 'End-to-End Marketplace Workflows',
      description:
        'Complete modules for 1:1 buyer-seller chat (REST history + WebSocket delivery), price offer negotiations (accept, reject, counter), seller reviews with average ratings, wishlists, and an admin analytics dashboard using Recharts and MUI DataGrid.',
    },
    {
      title: 'Billing Microservice Integration',
      description:
        'Includes a dedicated Axios client (dotnetApi.js) wired to a separate ASP.NET Core service for Plans, Subscriptions, Payments, and Invoices, forwarding the shared Spring Boot JWT Bearer token.',
    },
  ],
  modules: [
    'auth',
    'product',
    'auction',
    'offer',
    'chat',
    'review',
    'wishlist',
    'admin',
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages for backend logic, scripting, and querying data.',
    skills: ['Java', 'C#', 'JavaScript', 'SQL'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Frameworks and ORM layers for building structured web APIs.',
    skills: [
      'Spring Boot',
      'Hibernate',
      'ASP.NET Core',
      'Entity Framework Core',
      'REST APIs',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Technologies for building responsive, accessible user interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap'],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational databases for normalized schemas and reliable queries.',
    skills: ['PostgreSQL', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Daily tooling for version control, builds, and API testing.',
    skills: ['Git', 'GitHub', 'Maven', 'Postman'],
  },
  {
    id: 'concepts',
    title: 'Concepts',
    description: 'Architectural patterns and software engineering fundamentals.',
    skills: [
      'OOP',
      'JWT Authentication',
      'MVC Architecture',
      'Controller-Service-Repository Architecture',
      'Microservices Fundamentals',
    ],
  },
];
