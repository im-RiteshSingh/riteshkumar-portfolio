import type { FeaturedProjectMeta, GitHubRepo, GitHubUser } from '../types/github';

export const GITHUB_USERNAME = 'im-RiteshSingh';

export const PROFILE = {
  name: 'Ritesh Kumar',
  title: 'Java & Full Stack Developer | Computer Science Graduate',
  headline: 'Building Digital Experiences Through Code.',
  intro:
    'Computer Science graduate passionate about software development and building practical web applications. Experienced in developing and deploying business websites. Currently strengthening my Java, DSA and backend development skills.',
  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'RCC Institute of Information Technology',
    period: '2022–2026',
  },
  email: 'riteshlalganj4@gmail.com',
  githubUrl: 'https://github.com/im-RiteshSingh',
  previousPortfolioUrl: 'https://im-riteshsingh.github.io/codsoft_task2/',
  location: 'India',
  heroImage: '/src/assets/images/hero_workspace_1797962778143.jpg',
  heroImageAlt: 'Minimalist dark software engineering workspace with subtle emerald reflection at dusk',
} as const;

export const FEATURED_PROJECTS: FeaturedProjectMeta[] = [
  {
    repoName: 'Life-Save-Home-Care',
    displayTitle: 'Life Save Home Care',
    category: 'Home Healthcare & Critical Care',
    year: '2026',
    image: '/src/assets/images/proj_lifesave_healthcare_1798012127241.jpg',
    imageAlt:
      'Healthcare nurse providing calm home medical care with vitals monitor and emergency ambulance outside',
    shortRole: 'Official Healthcare Website',
    themeVariant: 'healthcare',
    accentColor: '#0EA5E9',
    summary:
      'Production healthcare website serving patients and families in Patna and across Bihar with home ICU setup, nursing care, doctor consultations, physiotherapy, diagnostics, and road, train, and air ambulance services.',
    verifiedStack: ['TypeScript', 'React', 'TanStack Router', 'Tailwind CSS', 'Vite', 'Vercel'],
    highlights: [
      'Home ICU Setup & Critical Care service pages',
      'Road, Train & Air Ambulance dispatch information',
      'Responsive enquiries & SEO-friendly structure',
    ],
    liveUrl: 'https://www.lifesavehomecare.com/',
    repoUrl: 'https://github.com/im-RiteshSingh/Life-Save-Home-Care',
    fallbackReadme: `# Life Save Home Care — Official Website

A responsive healthcare services website developed and customized for Life Save Home Care Pvt. Ltd., serving patients and families in Patna and other areas of Bihar, subject to service availability.

## Services Featured
- ICU Setup and Critical Care at Home
- Home Nursing Care
- Doctor Consultation at Home
- Physiotherapy Services
- Blood Sample Collection and Testing
- Road, Train, and Air Ambulance Services

## Technology Stack
- React, TypeScript, TanStack Router, Tailwind CSS, Vite, Vercel`,
  },
  {
    repoName: 'Care-Sathi',
    displayTitle: 'CareSaathi',
    category: 'Full-Stack Operations App',
    year: '2026',
    image: '/src/assets/images/proj_caresaathi_1797962779893.jpg',
    imageAlt: 'Minimalist layered frosted glass and matte black aluminum planes with soft emerald edge lighting',
    shortRole: 'Homecare Management Platform',
    summary:
      'Centralized homecare management platform enabling healthcare agencies to coordinate patients, caregivers, appointments, staff assignments, and daily operations through a structured dashboard.',
    verifiedStack: ['TypeScript', 'React', 'Express', 'Firebase', 'Tailwind CSS', 'Vite'],
    highlights: [
      'Patient, caregiver, and appointment coordination',
      'Staff assignment workflows for agencies',
      'Full-stack architecture with Express and Firebase',
    ],
    liveUrl: 'https://caresaathi.ai.studio/',
    repoUrl: 'https://github.com/im-RiteshSingh/Care-Sathi',
    fallbackReadme: `# CareSaathi

CareSaathi is a homecare management platform designed to help healthcare agencies manage patients, caregivers, appointments, staff assignments, and daily operations through a centralized dashboard. Built to simplify homecare coordination and improve operational efficiency.

## Verified Stack
- TypeScript, React, Vite, Tailwind CSS
- Express, Firebase, Lucide React, Motion`,
  },
  {
    repoName: 'ntrl-website',
    displayTitle: 'NTRL — Nirvan Testing Lab',
    category: 'Corporate Engineering Site',
    year: '2026',
    image: '/src/assets/images/proj_ntrl_1797962777447.jpg',
    imageAlt: 'Precision brushed stainless steel materials testing equipment on dark granite laboratory bench',
    shortRole: 'Corporate Website',
    summary:
      'Corporate web presence for Nirvan Testing & Research Laboratory Pvt. Ltd., presenting material testing services, NABL accreditation and ISO 9001:2015 sections, laboratory facilities, projects, and testing enquiries.',
    verifiedStack: ['TypeScript', 'React', 'TanStack Router', 'Tailwind CSS', 'Radix UI', 'Vite'],
    highlights: [
      'Testing services, industries, and equipment gallery',
      'NABL accreditation & ISO 9001:2015 sections',
      'Structured testing enquiry and quotation flow',
    ],
    liveUrl: 'https://ntrlindia.in',
    repoUrl: 'https://github.com/im-RiteshSingh/ntrl-website',
    fallbackReadme: `# NTRL Website

A professional corporate website developed for Nirvan Testing & Research Laboratory Pvt. Ltd. (NTRL), a testing and research laboratory based in Patna, Bihar.

## Features
- Testing and research service sections
- NABL accreditation and ISO 9001:2015 sections
- Project, client, and laboratory equipment showcase
- Testing enquiry form and contact quotation sections

## Tech Stack
- React.js, TypeScript, Tailwind CSS, Vite, Lucide React`,
  },
  {
    repoName: 'vayoda-real-estate-website',
    displayTitle: 'Vayoda Real Estate',
    category: 'Real Estate Showcase',
    year: '2026',
    image: '/src/assets/images/proj_vayoda_1797962779820.jpg',
    imageAlt: 'Contemporary concrete and timber luxury residence reflected in a calm infinity pool at dusk',
    shortRole: 'Property & Land Showcase',
    summary:
      'Responsive real estate showcase for residential plots, commercial land, apartments, houses, and villas, crafted around clean typography, structured browsing, and smooth transitions.',
    verifiedStack: ['TypeScript', 'React', 'TanStack Router', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    highlights: [
      'Residential, commercial, plot, and villa listings',
      'Responsive property browsing experience',
      'Smooth motion transitions with Framer Motion',
    ],
    liveUrl: 'https://vayoda-real-estate.vercel.app/',
    repoUrl: 'https://github.com/im-RiteshSingh/vayoda-real-estate-website',
    fallbackReadme: `# Vayoda Properties Showcase

A modern, responsive real estate website showcasing premium properties, residential land, commercial plots, apartments, houses, and villas with an elegant UI and seamless browsing experience.

## Tech Stack
- React, TypeScript, Tailwind CSS, TanStack Router, Lucide React, Framer Motion`,
  },
  {
    repoName: 'jindal-steel-website',
    displayTitle: 'Jindal Steel Pipe Co.',
    category: 'Industrial Business Website',
    year: '2026',
    image: '/src/assets/images/proj_jindal_1797962780940.jpg',
    imageAlt: 'Architectural macro photograph of precision-cut stainless steel pipes and structural steel beams',
    shortRole: 'Manufacturer & Supplier Site',
    summary:
      'Official business website for Jindal Steel Pipe Co. in Patna, Bihar, covering steel pipes, architectural railings and gates, UPVC and aluminium windows, Japanese chaukhat, and CNC laser cutting services.',
    verifiedStack: ['TypeScript', 'React', 'TanStack Router', 'Radix UI', 'Tailwind CSS', 'Vercel'],
    highlights: [
      'Product catalog & CNC laser cutting service showcase',
      'Project gallery and FAQ sections',
      'Google Maps, WhatsApp, and contact enquiry integration',
    ],
    liveUrl: 'https://jindal-steel-mauve.vercel.app/',
    repoUrl: 'https://github.com/im-RiteshSingh/jindal-steel-website',
    fallbackReadme: `# Jindal Steel Pipe Co. Website

A modern, responsive business website for Jindal Steel Pipe Co., showcasing steel fabrication services, architectural solutions, product galleries, and customer information.

## Services
- Steel Pipes, Railings & Gates, Open Glass Railings
- UPVC & Aluminium Windows & Doors
- Japanese Chaukhat & Windows
- CNC Laser Cutting Services

## Tech Stack
- React.js, TypeScript, Vite, Tailwind CSS, TanStack Router, Radix UI, Vercel`,
  },
  {
    repoName: 'Movie-dowloading-and-streaming',
    displayTitle: 'Movie Streaming & Download',
    category: 'Streaming Web Platform',
    year: '2026',
    image: '/src/assets/images/proj_sacred_hearts_cinema_1798012819991.jpg',
    imageAlt:
      'Minimalist private cinema screening room with warm ruby lighting and glowing projection beam',
    shortRole: 'SACRED-HEARTS Movie Platform',
    accentColor: '#F43F5E',
    summary:
      'Web-based movie streaming and downloading platform (SACRED-HEARTS) featuring user authentication, browsing, search, online playback, and offline downloads built with React, Tailwind CSS, Express, MongoDB, and Cloudinary.',
    verifiedStack: ['JavaScript', 'React', 'Tailwind CSS', 'Express', 'MongoDB', 'Cloudinary'],
    highlights: [
      'User authentication and registration',
      'Browse, search, and stream movies online',
      'Offline movie downloads & Dockerized setup',
    ],
    liveUrl: 'https://movie-dowloading-and-streaming.vercel.app',
    repoUrl: 'https://github.com/im-RiteshSingh/Movie-dowloading-and-streaming',
    fallbackReadme: `# SACRED-HEARTS

A web-based movie downloader and streaming platform enabling users to efficiently download and watch movies online, accessible from anywhere via a web browser.

## Features
- User authentication and registration
- Browse, search, and stream movies
- Download movies for offline viewing
- Responsive UI built with React and Tailwind CSS
- Secure backend with Express and MongoDB
- Media uploads managed via Cloudinary
- Docker setup support`,
  },
];

export const FEATURED_REPO_NAMES = new Set(FEATURED_PROJECTS.map((p) => p.repoName));

// Repositories whose live demo links should remain hidden across API, cache, and fallback data
export const HIDDEN_DEMO_REPOS = new Set(['setu_lms']);

export const FALLBACK_GITHUB_USER: GitHubUser = {
  login: 'im-RiteshSingh',
  name: 'Ritesh Kumar',
  bio: 'B.TECH (CSE) from RCCIIT, West Bengal',
  location: 'India',
  avatar_url: 'https://avatars.githubusercontent.com/u/128347246?v=4',
  html_url: 'https://github.com/im-RiteshSingh',
  blog: '',
  public_repos: 22,
  followers: 2,
  following: 6,
  created_at: '2023-03-20T05:12:17Z',
};

export const FALLBACK_GITHUB_REPOS: GitHubRepo[] = [
  {
    id: 1001,
    name: 'Life-Save-Home-Care',
    full_name: 'im-RiteshSingh/Life-Save-Home-Care',
    description:
      'Official Life Save Home Care website featuring home healthcare, ICU setup, nursing care, and road, train, and air ambulance services.',
    html_url: 'https://github.com/im-RiteshSingh/Life-Save-Home-Care',
    homepage: 'https://www.lifesavehomecare.com/',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    size: 83140,
    fork: false,
    has_pages: false,
    topics: ['ambulance-service', 'healthcare', 'home-care', 'train-ambulance'],
    pushed_at: '2026-12-19T00:00:00Z',
    updated_at: '2026-12-19T00:00:00Z',
    created_at: '2026-01-01T00:00:00Z',
    default_branch: 'main',
  },
  {
    id: 1002,
    name: 'Care-Sathi',
    full_name: 'im-RiteshSingh/Care-Sathi',
    description:
      'CareSaathi is a homecare management platform designed to help healthcare agencies manage patients, caregivers, appointments, staff assignments, and daily operations through a centralized dashboard.',
    html_url: 'https://github.com/im-RiteshSingh/Care-Sathi',
    homepage: 'https://caresaathi.ai.studio/',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    size: 1245,
    fork: false,
    has_pages: false,
    topics: ['healthcare', 'healthcare-ai'],
    pushed_at: '2026-12-07T00:00:00Z',
    updated_at: '2026-12-07T00:00:00Z',
    created_at: '2026-01-01T00:00:00Z',
    default_branch: 'main',
  },
  {
    id: 1003,
    name: 'ntrl-website',
    full_name: 'im-RiteshSingh/ntrl-website',
    description:
      'Professional corporate website for Nirvan Testing & Research Laboratory Pvt. Ltd. (NTRL), showcasing testing services, certifications, projects, laboratory facilities, and technical capabilities.',
    html_url: 'https://github.com/im-RiteshSingh/ntrl-website',
    homepage: 'https://ntrlindia.in',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    size: 21717,
    fork: false,
    has_pages: false,
    topics: ['corporate-website', 'laboratory-services', 'material-testing', 'quality-testing'],
    pushed_at: '2026-12-21T00:00:00Z',
    updated_at: '2026-12-21T00:00:00Z',
    created_at: '2026-01-01T00:00:00Z',
    default_branch: 'main',
  },
  {
    id: 1004,
    name: 'vayoda-real-estate-website',
    full_name: 'im-RiteshSingh/vayoda-real-estate-website',
    description:
      'A modern, responsive real estate website showcasing premium properties with an elegant UI, property listings, and seamless browsing experience.',
    html_url: 'https://github.com/im-RiteshSingh/vayoda-real-estate-website',
    homepage: 'https://vayoda-real-estate.vercel.app/',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    size: 2607,
    fork: false,
    has_pages: false,
    topics: [],
    pushed_at: '2026-12-21T00:00:00Z',
    updated_at: '2026-12-21T00:00:00Z',
    created_at: '2026-01-01T00:00:00Z',
    default_branch: 'main',
  },
  {
    id: 1005,
    name: 'jindal-steel-website',
    full_name: 'im-RiteshSingh/jindal-steel-website',
    description: 'Official website for Jindal Steel Pipe Co. in Patna, Bihar',
    html_url: 'https://github.com/im-RiteshSingh/jindal-steel-website',
    homepage: 'https://jindal-steel-mauve.vercel.app/',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    size: 1963,
    fork: false,
    has_pages: false,
    topics: ['pipes', 'steel'],
    pushed_at: '2026-12-19T00:00:00Z',
    updated_at: '2026-12-19T00:00:00Z',
    created_at: '2026-01-01T00:00:00Z',
    default_branch: 'main',
  },
  {
    id: 1006,
    name: 'Movie-dowloading-and-streaming',
    full_name: 'im-RiteshSingh/Movie-dowloading-and-streaming',
    description:
      'Frontend application for the SACRED-HEARTS movie streaming platform providing a responsive UI for browsing, streaming, and downloading movies.',
    html_url: 'https://github.com/im-RiteshSingh/Movie-dowloading-and-streaming',
    homepage: 'https://movie-dowloading-and-streaming.vercel.app',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    size: 1588,
    fork: false,
    has_pages: true,
    topics: [],
    pushed_at: '2026-03-16T00:00:00Z',
    updated_at: '2026-03-16T00:00:00Z',
    created_at: '2025-01-01T00:00:00Z',
    default_branch: 'main',
  },
  {
    id: 1007,
    name: 'SETU_LMS',
    full_name: 'im-RiteshSingh/SETU_LMS',
    description: null,
    html_url: 'https://github.com/im-RiteshSingh/SETU_LMS',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    size: 25,
    fork: false,
    has_pages: true,
    topics: [],
    pushed_at: '2025-12-16T00:00:00Z',
    updated_at: '2025-12-16T00:00:00Z',
    created_at: '2025-01-01T00:00:00Z',
    default_branch: 'main',
  },
  {
    id: 1008,
    name: 'codsoft_task2',
    full_name: 'im-RiteshSingh/codsoft_task2',
    description: 'Previous personal portfolio built with HTML and CSS.',
    html_url: 'https://github.com/im-RiteshSingh/codsoft_task2',
    homepage: 'https://im-riteshsingh.github.io/codsoft_task2/',
    language: 'CSS',
    stargazers_count: 0,
    forks_count: 0,
    size: 479,
    fork: false,
    has_pages: true,
    topics: [],
    pushed_at: '2025-12-06T00:00:00Z',
    updated_at: '2025-12-06T00:00:00Z',
    created_at: '2023-08-01T00:00:00Z',
    default_branch: 'main',
  },
  {
    id: 1009,
    name: 'whatsapp_chat_annalysis',
    full_name: 'im-RiteshSingh/whatsapp_chat_annalysis',
    description: null,
    html_url: 'https://github.com/im-RiteshSingh/whatsapp_chat_annalysis',
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    size: 1322,
    fork: false,
    has_pages: true,
    topics: [],
    pushed_at: '2023-09-22T00:00:00Z',
    updated_at: '2023-09-22T00:00:00Z',
    created_at: '2023-09-01T00:00:00Z',
    default_branch: 'main',
  },
  {
    id: 1010,
    name: 'Courier_Management_Sytem',
    full_name: 'im-RiteshSingh/Courier_Management_Sytem',
    description: null,
    html_url: 'https://github.com/im-RiteshSingh/Courier_Management_Sytem',
    homepage: null,
    language: 'C',
    stargazers_count: 2,
    forks_count: 0,
    size: 30,
    fork: false,
    has_pages: false,
    topics: [],
    pushed_at: '2023-08-16T00:00:00Z',
    updated_at: '2023-08-16T00:00:00Z',
    created_at: '2023-08-01T00:00:00Z',
    default_branch: 'master',
  },
];

export const STACK_GROUPS = [
  {
    label: 'Languages',
    items: ['Java', 'C', 'JavaScript', 'TypeScript'],
  },
  {
    label: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    label: 'Database & Tools',
    items: ['SQL', 'MongoDB', 'Firebase', 'Git', 'GitHub'],
  },
] as const;
