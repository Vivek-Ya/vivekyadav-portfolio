import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code, Cloud, Wrench, ArrowLeft, CheckCircle, Briefcase, GraduationCap, BarChart3 } from 'lucide-react';

const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'objective', label: 'Objective' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

const skillGroups = [
  {
    title: 'Programming Languages',
    summary: 'Daily drivers for building performant services and polished interfaces.',
    skills: ['Java', 'Python', 'JavaScript']
  },
  {
    title: 'Frameworks & Technologies',
    summary: 'Ecosystems used to ship scalable, secure, microservice-ready products.',
    skills: ['Spring Boot', 'Hibernate', 'Node.js', 'React.js', 'OAuth 2.0', 'RESTful APIs', 'Microservices']
  },
  {
    title: 'Tools',
    summary: 'Utilities and platforms that keep delivery efficient and reliable.',
    skills: ['Git', 'MySQL', 'Bootstrap', 'Postman', 'Maven']
  },
  {
    title: 'Other Skills',
    summary: 'Core strengths that support clean architecture and team-wide velocity.',
    skills: ['Data Structures & Algorithms', 'Problem-Solving', 'Cloud APIs', 'Debugging', 'Team Collaboration', 'GenAI']
  }
];

const projects = [
    {
      title: 'Multi-cloud File Storage Application',
      description: 'Connect Google Drive, OneDrive, and Dropbox through a single neon-themed workspace with drag-and-drop collaboration.',
      overview: 'Multi-Cloud Storage is a production-ready platform for linking Google Drive, Microsoft OneDrive, and Dropbox accounts so distributed teams can browse, upload, move, and secure files from one polished dashboard.',
      features: [
        'Unified storage dashboard surfaces provider health, quota usage, and recent activity in real time.',
        'OAuth 2.0 onboarding with secure server-side token storage and automatic refresh cycles.',
        'Rich file manager supports drag-and-drop uploads, bulk actions, starring, move, rename, and folder creation.',
        'Global search, analytics, and themed notifications built with Material UI and custom neon styling.',
        'Spring Boot backend is deployed on Render while the React front end ships from Vercel using automated builds.'
      ],
      screens: [
        {
          image: '/screenshots/multi-cloud-storage/Dashboard.png',
          alt: 'Dashboard summarizing provider health and usage',
          title: 'Unified Storage Dashboard',
          description: 'Shows cross-cloud usage trends, account health, and recent activity so teams can monitor provider performance at a glance.'
        },
        {
          image: '/screenshots/multi-cloud-storage/Login-Page.png',
          alt: 'Login view with brand visuals and call to action',
          title: 'Guided Authentication Flow',
          description: 'Polished login page primes users for OAuth onboarding across Google, Microsoft, and Dropbox with clear call-to-action cues.'
        },
        {
          image: '/screenshots/multi-cloud-storage/Dark-Mode.png',
          alt: 'File manager UI displayed in dark mode',
          title: 'Neon Night Theme',
          description: 'Dark theme pairs provider accent colors with neon highlights, ensuring late-night sessions stay comfortable while remaining on brand.'
        }
      ],
      tech: ['Spring Boot', 'Java', 'React', 'Node.js', 'Docker', 'CSS', 'JavaScript', 'Render', 'Cloud APIs', 'Vercel'],
      github: 'https://github.com/Vivek-Ya/multi-cloud-storage',
      live: 'https://multi-cloud-storage.vercel.app',
      image: '🗂️'
    },
    {
      title: 'MainFrame — Productivity Dashboard',
      description: 'Full‑stack productivity dashboard with real‑time activity feeds and goal tracking.',
      overview:
        'MainFrame is a modern full‑stack app that helps users track activities, set goals, and visualize progress in real time. The backend (Spring Boot) supports dev H2 and production MySQL profiles, secure Google OAuth2 sign‑in, and JWT sessions; the frontend (Vite + React + TypeScript) delivers a responsive Tailwind UI with WebSocket live updates. The project is development and deployment ready with Docker, actuator metrics, and secret‑scanning hygiene.',
      features: [
        'Real‑time activity feed via STOMP over SockJS (WebSocket fallback)',
        'Goals workspace with progress history, streaks, and milestone detection',
        'Google OAuth2 + JWT authentication and role-based access',
        'H2 dev profile and MySQL production profile (config via environment variables)',
        'Typed API client (Axios + TypeScript) and resilient error handling',
        'Actuator endpoints and Prometheus metrics for observability',
        'Environment templating (.env.example) and .gitignore/secret scanning hygiene',
        'Dockerfile + docker‑compose for simple local deployment'
      ],
      screens: [
        {
          image: '/screenshots/mainframe/dashboard.png',
          alt: 'Main dashboard with productivity score and trends',
          title: 'Dashboard',
          description: 'Overview of productivity score, activity breakdown, RPG stat bar, and recent trends.'
        },
        {
          image: '/screenshots/mainframe/live-feed.png',
          alt: 'Live activity feed',
          title: 'Live Activity Feed',
          description: 'Real‑time feed of user activities delivered via WebSockets (STOMP over SockJS).'
        },
        {
          image: '/screenshots/mainframe/goals-workspace.png',
          alt: 'Goals workspace and progress',
          title: 'Goals Workspace',
          description: 'Create, update, and backfill goals; view progress, streaks, and milestones.'
        },
        {
          image: '/screenshots/mainframe/profile-settings.png',
          alt: 'Profile and settings',
          title: 'Profile & Settings',
          description: 'User profile, avatar upload, quiet hours, and integrations configuration.'
        }
      ],
      tech: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Spring Boot',
        'Java 17',
        'Maven',
        'H2 (dev)',
        'MySQL (prod)',
        'JWT',
        'OAuth2 (Google)',
        'STOMP / SockJS (WebSockets)',
        'Lombok',
        'HikariCP',
        'Prometheus / Spring Actuator',
        'Docker'
      ],
      github: 'https://github.com/Vivek-Ya/MainFrame',
      live: null,
      image: '🧭'
    },
    {
      title: 'MainFrame — Local Dev / Quickstart',
      description: 'Local development profile and deployment helpers for MainFrame.',
      overview:
        'This companion entry documents how to run MainFrame locally and in containers. It emphasizes the dev profile (H2 DB), environment variable usage, and included Docker/Docker Compose support to help reviewers try the app quickly.',
      features: [
        "Single‑command local dev with ./mvnw spring-boot:run (dev profile uses H2)",
        'Frontend dev server via Vite at http://localhost:5173',
        'Dockerfile(s) and docker-compose.yml for containerized backend + frontend',
        '.env.example template and .gitignore entries for secret safety',
        'Prometheus metrics and actuator endpoints for observability during testing'
      ],
      screens: [
        {
          image: '/screenshots/mainframe/local-setup-terminal.png',
          alt: 'Terminal showing local dev servers',
          title: 'Local Dev Servers',
          description: 'Backend running on 8080 (dev profile) and frontend on 5173 (Vite).'
        }
      ],
      tech: [
        'Spring Boot (dev: H2)',
        'Vite (dev server)',
        'Docker & docker‑compose',
        'Maven wrapper',
        'Environment variables (.env)',
        'Prometheus / Actuator'
      ],
      github: 'https://github.com/Vivek-Ya/MainFrame',
      live: null,
      image: '⚙️'
    }
  ];

  const experiences = [
    {
      company: 'Chegg India',
      role: 'Subject Matter Expert',
      duration: "Nov'23 - Jul'24",
      location: 'Remote',
      achievements: [
        'Solved 160+ advanced-level computer science questions with detailed, student-first explanations.',
        'Guided 1,000+ learners through complex concepts by tailoring examples to their understanding levels.',
        'Maintained a 90% satisfaction rating driven by clarity, rigor, and responsiveness across sessions.'
      ],
      tech: ['Java', 'Python', 'Algorithms', 'Pedagogy'],
      logo: '/logo/Chegg-logo.jpg',
      link: 'https://www.cheggindia.com'
    },
    {
      company: 'Infosys',
      role: 'Intern',
      duration: "Oct'24 - Dec'24",
      location: 'Remote',
      achievements: [
        'Delivered a unified file management interface integrating Google Drive and OneDrive with Spring Boot and Angular.',
        'Implemented OAuth 2.0 based authentication for multi-cloud users, ensuring secure access across providers.',
        'Optimized synchronization algorithms to reduce latency and elevate overall application responsiveness.'
      ],
      tech: ['Spring Boot', 'Angular', 'MySQL', 'OAuth 2.0'],
      logo: '/logo/Infosys_logo.svg.png',
      link: 'https://www.infosys.com'
    }
  ];

  const educationHistory = [
    {
      school: 'JSS Academy Of Technical Education',
      degree: 'B.Tech · Information Technology',
      duration: '2022 - 2026 (expected)',
      details: [
        'CGPA: 7.03 with emphasis on scalable backend systems and cloud-native architecture.',
        'Active contributor to collegiate coding circles and hackathons focused on digital transformation.'
      ],
      meta: ['CGPA 7.03', 'IT Major'],
      logo: '/logo/jss_logo.png',
      link: null
    },
    {
      school: 'Lucknow Public School',
      degree: 'Class XII · ISC',
      duration: '2022',
      details: [
        'Secured 80.8% with specialization in Physics, Chemistry, and Mathematics.',
        'Led the computer science club, organizing weekly problem-solving cohorts.'
      ],
      meta: ['80.8%', 'Science Stream'],
      logo: '/logo/lpc-logo.png',
      link: null
    },
    {
      school: 'Lucknow Public School',
      degree: 'Class X · ICSE',
      duration: '2020',
      details: [
        'Achieved 87.8%, building strong fundamentals in mathematics and logical reasoning.',
        'Represented the school at state-level coding and robotics contests.'
      ],
      meta: ['87.8%', 'Mathematics Honors'],
      logo: '/logo/lpc-logo.png',
      link: null
    }
  ];

  const certifications = [
    {
      name: 'Generative AI Foundations Certificate',
      org: 'upGrad',
      date: '8th October, 2025',
      icon: '🎓',
      link: 'https://www.upgrad.com/lxp/learner/certificate/program/68a30c84cb8181e0ff5ca94d'
    }
    //{
      //name: 'AWS Certified Solutions Architect',
      //org: 'AWS',
      //date: 'May 2025',
      //icon: '☁️',
      //link: 'https://aws.amazon.com/verification'
    //},
   // {
      //name: 'React Advanced Concepts',
      //org: 'Udemy',
      //date: 'April 2025',
      //icon: '⚛️',
      //link: 'https://udemy.com/certificate/your-cert'
    //},
    //{
      //name: 'Docker & Kubernetes',
     // org: 'LinkedIn Learning',
     // date: 'March 2025',
      //icon: '🐳',
     // link: 'https://linkedin.com/learning/certificates'
    //}
  ];

const renderGroupIcon = (title) => {
  const lower = title.toLowerCase();
  if (lower.includes('language')) return <Code size={18} />;
  if (lower.includes('framework')) return <Wrench size={18} />;
  if (lower.includes('cloud')) return <Cloud size={18} />;
  if (lower.includes('product')) return <BarChart3 size={18} />;
  return <Code size={18} />;
};

const ProjectDetail = ({ project, onBack, darkMode }) => {
  if (!project) {
    return null;
  }

  return (
    <section className={`project-detail ${darkMode ? 'project-detail-dark' : 'project-detail-light'}`}>
      <div className="max-w-6xl mx-auto px-6 py-24 space-y-12">
        <button type="button" onClick={onBack} className="link-card back-to-projects">
          <ArrowLeft size={18} />
          Back to Projects
        </button>
        <div className="project-detail-links">
          {project.live ? (
            <a href={project.live} target="_blank" rel="noreferrer" className="link-card link-live">
              <ExternalLink size={18} />
              Live Demo
            </a>
          ) : null}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer" className="link-card">
              <Github size={18} />
              GitHub Repo
            </a>
          ) : null}
        </div>
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.6em] text-cyan-300">Project Detail</p>
          <h1 className="text-4xl md:text-5xl font-bold futuristic-heading">{project.title}</h1>
          <p className={`text-lg ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{project.description}</p>
        </header>
        <div className="detail-panel space-y-6">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Overview</p>
          <p>{project.overview}</p>
          {project.features?.length ? (
            <div className="grid gap-4">
              {project.features.map((feature, idx) => (
                <div key={idx} className="feature-chip">
                  <CheckCircle className="feature-icon" size={18} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
        {project.screens?.length ? (
          <div className="detail-gallery">
            {project.screens.map((screen, idx) => (
              <figure key={`${screen.title}-${idx}`} className="detail-figure">
                <img src={screen.image} alt={screen.alt} className="detail-image" />
                <figcaption className="detail-caption">
                  <strong className="text-sm uppercase tracking-[0.3em]">{screen.title}</strong>
                  <span className="text-sm">{screen.description}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
        {project.tech?.length ? (
          <div className="project-tech">
            <h2 className="text-sm uppercase tracking-[0.4em] text-cyan-300">Tech Stack Used</h2>
            <div className="project-tech-list">
              {project.tech.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [showCustomCursor, setShowCustomCursor] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactToast, setContactToast] = useState(null);
  const contactToastTimeoutRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle('light-mode', !darkMode);
  }, [darkMode]);

  useEffect(() => {
    const handleMouseMove = (event) => {
      setCursorPosition({ x: event.clientX, y: event.clientY });
    };

    const handleMouseEnter = () => setShowCustomCursor(true);
    const handleMouseLeave = () => setShowCustomCursor(false);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      document.documentElement.style.setProperty('--scroll-y', String(window.scrollY || 0));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const animatedElements = Array.from(document.querySelectorAll('[data-animate]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    animatedElements.forEach((element) => observer.observe(element));

    return () => {
      animatedElements.forEach((element) => observer.unobserve(element));
    };
  }, []);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { threshold: 0.45 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  useEffect(() => () => {
    if (contactToastTimeoutRef.current) {
      clearTimeout(contactToastTimeoutRef.current);
    }
  }, []);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setActiveSection('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToProjects = () => {
    setSelectedProject(null);
    setActiveSection('projects');
    requestAnimationFrame(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const showContactToast = (toast) => {
    if (contactToastTimeoutRef.current) {
      clearTimeout(contactToastTimeoutRef.current);
    }

    setContactToast(toast);

    contactToastTimeoutRef.current = window.setTimeout(() => {
      setContactToast(null);
    }, 4200);
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !message || !isEmailValid) {
      showContactToast({
        variant: 'error',
        title: 'Double-check your details',
        message: 'Please share your name, a valid email, and a short message so I can respond.',
      });
      return;
    }

    showContactToast({
      variant: 'success',
      title: 'Contact sent successfully',
      message: 'Thanks for reaching out! I will get back to you shortly.',
    });

    event.target.reset();
  };

  const scrollToSection = (id) => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const getInitials = (value = '') =>
    value
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0]?.toUpperCase())
      .join('')
      .slice(0, 2);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      {contactToast ? (
        <div className={`contact-toast contact-toast--${contactToast.variant}`} role="status" aria-live="polite">
          <div className="contact-toast-inner">
            <span className="contact-toast-icon" aria-hidden="true">
              {contactToast.variant === 'error' ? '⚠️' : '✨'}
            </span>
            <div className="contact-toast-content">
              <p className="contact-toast-title">{contactToast.title}</p>
              <p className="contact-toast-message">{contactToast.message}</p>
            </div>
          </div>
        </div>
      ) : null}
      {showCustomCursor && (
        <div
          className={`custom-cursor ${darkMode ? 'cursor-dark' : 'cursor-light'}`}
          style={{ transform: `translate3d(${cursorPosition.x}px, ${cursorPosition.y}px, 0) translate(-50%, -50%)` }}
        />
      )}
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${darkMode ? 'bg-gray-950/90 shadow-[0_0_45px_rgba(56,189,248,0.25)]' : 'bg-white/80 shadow-[0_0_45px_rgba(14,165,233,0.15)]'} backdrop-blur-xl`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="brand-name"
              aria-label="Vivek Yadav home"
            >
              Vivek Yadav
            </button>
            <span className="hidden md:block text-xs uppercase tracking-[0.4em] text-cyan-400/80">Portfolio</span>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            {navigation.map(link => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`nav-link ${activeSection === link.id ? 'nav-link-active' : ''}`}
              >
                {link.label}
              </button>
            ))}
            <span className="hidden sm:inline-flex h-8 w-px bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent" aria-hidden="true" />
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="nav-link nav-toggle"
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <span className="toggle-emoji" role="img" aria-label="Switch to day mode">
                  ☀️
                </span>
              ) : (
                <span className="toggle-emoji" role="img" aria-label="Switch to night mode">
                  🌙
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {selectedProject ? (
        <ProjectDetail project={selectedProject} onBack={handleBackToProjects} darkMode={darkMode} />
      ) : (
        <>
          {/* Hero Section */}
          <section id="home" className={`relative min-h-screen flex items-center justify-center overflow-hidden ${darkMode ? 'bg-slate-950' : 'bg-slate-100'}`}>
            <div
              className="parallax-layer layer-gradient"
              style={{ transform: 'translate3d(0, calc(var(--scroll-y, 0) * -0.18px), 0)' }}
            />
            <div className="parallax-layer layer-grid" />
            <div
              className="parallax-layer layer-stars"
              style={{ transform: 'translate3d(0, calc(var(--scroll-y, 0) * -0.05px), 0)' }}
            />
            <div className="floating-orb orb-left" />
            <div className="floating-orb orb-right" />
            <div className="max-w-6xl mx-auto px-6 py-32 relative z-10 flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 space-y-8 text-center lg:text-left">
                <div className="hero-ident space-y-4">
                  <div className="hero-kicker">
                    <span className="hero-kicker-dot" />
                    <span>Full Stack Futurist</span>
                  </div>
                  <h1 className="hero-name" aria-label="Vivek Yadav" tabIndex={0}>
                    Vivek <span>Yadav</span>
                  </h1>
                  <p className="hero-role">Software Engineer · Cloud Native Builder</p>
                </div>

                <div className="contact-quick-links" role="list">
                  <a role="listitem" className="contact-quick-link" href="mailto:yyyyvivek0911@gmail.com">
                    <Mail size={18} />
                    yyyyvivek0911@gmail.com
                  </a>
                  <a role="listitem" className="contact-quick-link" href="tel:+918303966648">
                    <Phone size={18} />
                    +91-8303966648
                  </a>
                  <a role="listitem" className="contact-quick-link" href="https://github.com/Vivek-Ya" target="_blank" rel="noreferrer">
                    <Github size={18} />
                    github.com/Vivek-Ya
                  </a>
                  <a role="listitem" className="contact-quick-link" href="https://www.linkedin.com/in/vivekya/" target="_blank" rel="noreferrer">
                    <Linkedin size={18} />
                    linkedin.com/in/vivekya
                  </a>
                </div>

                <p className={`max-w-3xl mx-auto lg:mx-0 text-lg sm:text-xl ${darkMode ? 'text-slate-100' : 'text-slate-600'}`}>
                  I create innovative, scalable, and user-centric web applications using modern tech stacks, delivering high-performance solutions with a focus on seamless user experience, secure cloud integration, and cutting-edge functionality.
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <button onClick={() => scrollToSection('projects')} className="btn-primary">
                    Explore Projects
                  </button>
                  <button onClick={() => scrollToSection('contact')} className="btn-ghost">
                    Connect With Me
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm uppercase tracking-[0.3em] text-cyan-200/80 text-center sm:text-left">
                  <div className="stat-pill">
                    <span>Cloud</span>
                    <strong>AWS · Render</strong>
                  </div>
                  <div className="stat-pill">
                    <span>Frontend</span>
                    <strong>React 19</strong>
                  </div>
                  <div className="stat-pill">
                    <span>Specialty</span>
                    <strong>AI &amp; Automation</strong>
                  </div>
                </div>
              </div>
              <div className="flex-1 relative w-full max-w-md">
                <div className="holographic-shell">
                  <div className="floating-panel floating-panel-primary">
                    <p className="panel-label">Latest Release</p>
                    <p className="panel-value">Multi-Cloud Storage</p>
                    <p className="panel-sub">Render API · Vercel Frontend</p>
                  </div>
                  <div className="floating-panel floating-panel-secondary">
                    <p className="panel-label">Focus 2025</p>
                    <p className="panel-value">Learning AI · Project Builds</p>
                    <p className="panel-sub">Experimenting with GenAI-powered solutions</p>
                  </div>
                  <div className="floating-sphere sphere-one" />
                  <div className="floating-sphere sphere-two" />
                  <div className="hologram-grid" />
                </div>
              </div>
            </div>
            <div className="scroll-indicator" aria-hidden="true">
              <span />
              <p>Scroll</p>
            </div>
          </section>

          {/* Objective Section */}
          <section id="objective" className={`py-20 relative overflow-hidden ${darkMode ? 'bg-slate-950/92' : 'bg-white/90'}`}>
            <div className="section-ambient section-ambient--objective" aria-hidden="true" />
            <div className="max-w-5xl mx-auto px-6 relative z-10">
              <div className="objective-card reveal-on-scroll" data-animate>
                <div className="section-kicker">
                  <BarChart3 size={18} />
                  <span>Objective Statement</span>
                </div>
                <h2 className="objective-heading">Aspiring Software Engineer Focused on Impactful Delivery</h2>
                <p>
                  Aspiring software engineer with a passion for leveraging technology to solve complex problems. Eager to contribute to innovative solutions in technology consulting, digital transformation, and data-driven strategies within a collaborative and diverse environment. Highly skilled in programming, software development, and cloud computing with a strong focus on building scalable applications.
                </p>
              </div>
            </div>
          </section>

          {/* Experience Section */}
          <section id="experience" className={`py-24 relative overflow-hidden ${darkMode ? 'bg-slate-950/95' : 'bg-slate-100/90'}`}>
            <div className="section-ambient" aria-hidden="true" />
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="text-center md:text-left mb-20 space-y-4 reveal-on-scroll" data-animate>
                <div className="section-kicker">
                  <Briefcase size={18} />
                  <span>Work Experience</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold futuristic-heading">
                  Work experience engineered for measurable impact
                </h2>
                <p className={`max-w-3xl ${darkMode ? 'text-slate-100' : 'text-slate-600'}`}>
                  Every engagement blends systems thinking with thoughtful UX to ship resilient products that feel futuristic yet grounded in business outcomes.
                </p>
              </div>

              <div className="timeline">
                {experiences.map((experience, idx) => {
                  const initials = getInitials(experience.company);
                  return (
                    <article
                      key={experience.company}
                      className="timeline-item reveal-on-scroll"
                      data-animate
                      style={{ transitionDelay: `${idx * 120}ms` }}
                    >
                      <div className="timeline-marker">
                        {experience.logo ? (
                          experience.link ? (
                            <a href={experience.link} className="company-logo" aria-label={`${experience.company} logo`} target="_blank" rel="noreferrer">
                              <img src={experience.logo} alt={`${experience.company} logo`} />
                            </a>
                          ) : (
                            <div className="company-logo" aria-hidden="true">
                              <img src={experience.logo} alt={`${experience.company} logo`} />
                            </div>
                          )
                        ) : (
                          <div className="company-logo placeholder" role="img" aria-label={`${experience.company} logo placeholder`}>
                            {initials}
                          </div>
                        )}
                        <span className="timeline-line" aria-hidden="true" />
                      </div>
                      <div className="timeline-card">
                        <header className="timeline-card-header">
                          <div className="timeline-card-title">
                            <h3 className="job-title">{experience.role}</h3>
                            <span className="job-duration">{experience.duration}</span>
                          </div>
                          <p className="job-company">{experience.company}</p>
                          <p className="job-location">{experience.location}</p>
                          <div className="timeline-chips">
                            {experience.tech.map((tech) => (
                              <span key={tech} className="chip chip-compact">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </header>
                        <ul className="timeline-bullets">
                          {experience.achievements.map((item, pointIdx) => (
                            <li key={pointIdx} className="timeline-bullet" style={{ '--bullet-index': pointIdx }}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className={`py-24 relative overflow-hidden ${darkMode ? 'bg-slate-950' : 'bg-white'}`}>
            <div className="section-ambient section-ambient--skills" aria-hidden="true" />
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="text-center mb-16 space-y-4 reveal-on-scroll" data-animate>
                <div className="section-kicker">
                  <BarChart3 size={18} />
                  <span>Skills Matrix</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold futuristic-heading">
                  Skills grounded in shipped experiences
                </h2>
                <p className={`max-w-3xl mx-auto ${darkMode ? 'text-slate-100' : 'text-slate-600'}`}>
                  Hover over any skill to see how it shaped the portfolio projects—each note ties back to hands-on delivery.
                </p>
              </div>

              <div className="skills-collection">
                {skillGroups.map((group, groupIdx) => (
                  <div
                    key={group.title}
                    className="skill-collection-block reveal-on-scroll"
                    data-animate
                    style={{ transitionDelay: `${groupIdx * 110}ms` }}
                  >
                    <div className="skill-collection-header">
                      <div className="skill-icon">{renderGroupIcon(group.title)}</div>
                      <div>
                        <h3 className="skill-collection-title">{group.title}</h3>
                        <p className="skill-collection-summary">{group.summary}</p>
                      </div>
                    </div>
                    <ul className="skill-collection-list">
                      {group.skills.map((skill) => (
                        <li key={skill} className="skill-collection-item">
                          <span className="skill-dot" aria-hidden="true" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className={`relative py-24 overflow-hidden ${darkMode ? 'bg-slate-950' : 'bg-slate-100'}`}>
            <div className="absolute inset-0 hidden md:block opacity-30 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.4),transparent_55%)]" aria-hidden="true" />
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="text-center mb-16 space-y-4">
                <p className="text-sm uppercase tracking-[0.6em] text-cyan-300">Showcase</p>
                <h2 className="text-4xl md:text-5xl font-bold futuristic-heading">
                  Featured builds that feel alive
                </h2>
                <p className={`max-w-2xl mx-auto ${darkMode ? 'text-slate-100' : 'text-slate-600'}`}>
                  Hover to peek at the stack, click to dive into detailed breakdowns with live deployments, architecture insights, and glowing visuals.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                {projects.map((project, idx) => (
                  <div
                    key={idx}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleProjectClick(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleProjectClick(project);
                      }
                    }}
                    aria-label={`View details for ${project.title}`}
                    className={`project-card group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      darkMode ? 'bg-slate-900/70' : 'bg-white/80'
                    } cursor-pointer`}
                  >
                    <div className="project-glow" aria-hidden="true" />
                    <div className="project-inner">
                      <div className="project-avatar">
                        <span>{project.image}</span>
                        <div className="avatar-glow" aria-hidden="true" />
                      </div>
                      <div className="space-y-5">
                        <div>
                          {project.comingSoon ? <span className="coming-soon-badge">Coming Soon</span> : null}
                          <h3 className="text-2xl font-semibold futuristic-subheading mb-2">{project.title}</h3>
                          <p className={`leading-relaxed ${darkMode ? 'text-slate-100' : 'text-slate-600'}`}>{project.description}</p>
                        </div>
                        <div className="project-meta">
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech, i) => (
                              <span key={i} className="chip">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm">
                            {project.github ? (
                              <a
                                href={project.github}
                                onClick={(e) => e.stopPropagation()}
                                className="link-glow"
                                target="_blank"
                                rel="noreferrer"
                              >
                                <Github size={18} />
                                GitHub
                              </a>
                            ) : null}
                            {project.live && (
                              <a
                                href={project.live}
                                onClick={(e) => e.stopPropagation()}
                                target="_blank"
                                rel="noreferrer"
                                className="link-glow"
                              >
                                <ExternalLink size={18} />
                                Live Demo
                              </a>
                            )}
                            {project.comingSoon ? (
                              <span className="coming-soon-note">Details unlocking soon</span>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Education Section */}
          <section id="education" className={`py-24 relative overflow-hidden ${darkMode ? 'bg-slate-950/90' : 'bg-slate-100/85'}`}>
            <div className="section-ambient section-ambient--education" aria-hidden="true" />
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              <div className="text-center mb-16 space-y-4 reveal-on-scroll" data-animate>
                <div className="section-kicker">
                  <GraduationCap size={18} />
                  <span>Education Timeline</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold futuristic-heading">Education that energizes innovation</h2>
                <p className={`max-w-3xl mx-auto ${darkMode ? 'text-slate-100' : 'text-slate-600'}`}>
                  Continuing education keeps skills sharp and strategy informed—each milestone unfolds as the portfolio evolves.
                </p>
              </div>

              <div className="timeline timeline--education">
                {educationHistory.map((edu, idx) => (
                  <article
                    key={edu.school}
                    className="timeline-item timeline-item--education reveal-on-scroll"
                    data-animate
                    style={{ transitionDelay: `${idx * 140}ms` }}
                  >
                    <div className="timeline-marker education-marker">
                      {edu.logo ? (
                        edu.link ? (
                          <a href={edu.link} className="company-logo education-logo" aria-label={`${edu.school} logo`} target="_blank" rel="noreferrer">
                            <img src={edu.logo} alt={`${edu.school} logo`} />
                          </a>
                        ) : (
                          <div className="company-logo education-logo" aria-hidden="true">
                            <img src={edu.logo} alt={`${edu.school} logo`} />
                          </div>
                        )
                      ) : (
                        <div className="company-logo placeholder" role="img" aria-label={`${edu.school} logo placeholder`}>
                          {getInitials(edu.school)}
                        </div>
                      )}
                      <span className="timeline-line" aria-hidden="true" />
                    </div>
                    <div className="timeline-card education-card">
                      <div className="timeline-card-title">
                        <h3 className="job-title">{edu.degree}</h3>
                        <span className="job-duration">{edu.duration}</span>
                      </div>
                      <p className="job-company">{edu.school}</p>
                      {edu.meta?.length ? (
                        <div className="education-meta" aria-hidden="true">
                          {edu.meta.map((item) => (
                            <span key={item} className="chip chip-compact education-chip">
                              {item}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <ul className="timeline-bullets education-bullets">
                        {edu.details.map((detail, detailIdx) => (
                          <li key={detailIdx} className="timeline-bullet" style={{ '--bullet-index': detailIdx }}>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Certifications Section */}
          <section id="certifications" className={`py-24 ${darkMode ? 'bg-slate-950/95' : 'bg-white/90'}`}>
            <div className="max-w-6xl mx-auto px-6 space-y-12">
              <div className="text-center space-y-4">
                <p className="text-sm uppercase tracking-[0.6em] text-cyan-300">Credentials</p>
                <h2 className="text-4xl font-bold futuristic-heading">Certified excellence</h2>
                <p className={`max-w-2xl mx-auto ${darkMode ? 'text-slate-100' : 'text-slate-600'}`}>
                  Continuous learning in emerging technologies keeps solutions sharp and interview conversations memorable.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {certifications.map((cert, idx) => (
                  <a
                    key={idx}
                    href={cert.link}
                    className="credential-card"
                  >
                    <div className="credential-icon">{cert.icon}</div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold futuristic-subheading">{cert.name}</h3>
                      <p className="text-cyan-300 text-sm">{cert.org}</p>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{cert.date}</p>
                    </div>
                    <span className="heading-beam" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className={`relative py-24 ${darkMode ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950' : 'bg-gradient-to-b from-slate-100 via-white to-slate-100'}`}>
            <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.6em] text-cyan-300">About Me</p>
                <h2 className="text-4xl md:text-5xl font-bold futuristic-heading">Java web developer focused on reliable products</h2>
                <div className="about-panel">
                  <p>
                    I'm a Java web developer focused on building reliable, cloud-backed products with Spring Boot, Hibernate, and React. Lately, I’ve been diving into AI so I can ship smarter features faster.
                  </p>
                  <p>
                    Whether it's a secure OAuth flow, a responsive interface, or a GenAI-powered workflow, I love turning ideas into experiences that run smoothly and feel intuitive.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-3 text-sm uppercase tracking-[0.3em] text-cyan-200/80">
                  <div className="stat-pill">
                    <span>Stack</span>
                    <strong>React · Spring Boot</strong>
                  </div>
                  <div className="stat-pill">
                    <span>Learning</span>
                    <strong>AI &amp; GenAI</strong>
                  </div>
                  <div className="stat-pill">
                    <span>Current Drive</span>
                    <strong>Production-ready AI projects</strong>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="about-orb" />
                <div className="about-card">
                  <h3>Rapid Snapshot</h3>
                  <ul>
                    <li>Generative AI Foundations certified · 2025</li>
                    <li>Shipping Java + Spring web apps with clean REST APIs</li>
                    <li>Prototyping AI-driven assistants and automation flows</li>
                    <li>Collaborative teammate with a calm, solution-oriented approach</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className={`py-24 relative overflow-hidden ${darkMode ? 'bg-slate-950' : 'bg-slate-100'}`}>
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.35),transparent_55%)]" aria-hidden="true" />
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              <div className="text-center mb-16 space-y-4">
                <p className="text-sm uppercase tracking-[0.6em] text-cyan-300">Connect</p>
                <h2 className="text-4xl font-bold futuristic-heading">Let’s collaborate on the next big thing</h2>
                  <p className={`max-w-2xl mx-auto ${darkMode ? 'text-slate-100' : 'text-slate-600'}`}>
                  Drop a message, schedule a call, or ping me on socials. I’m ready to help craft experiences that feel ahead of their time.
                </p>
              </div>
              <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12">
                <div className="contact-card">
                  <h3>Direct Links</h3>
                  <p>
                    Prefer a quick chat? Reach out through any of these channels and I’ll respond quickly.
                  </p>
                  <div className="contact-links">
                    <a href="mailto:yyyyvivek0911@gmail.com">
                      <Mail size={20} />
                      yyyyvivek0911@gmail.com
                    </a>
                    <a href="tel:+918303966648">
                      <Phone size={20} />
                      +91-8303966648
                    </a>
                    <a href="https://www.linkedin.com/in/vivekya/">
                      <Linkedin size={20} />
                      LinkedIn Profile
                    </a>
                    <a href="https://github.com/Vivek-Ya">
                      <Github size={20} />
                      GitHub Profile
                    </a>
                  </div>
                  <div className="contact-pulse" aria-hidden="true" />
                </div>
                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <label>
                    <span>Name</span>
                    <input type="text" name="name" placeholder="Neo Futurist" />
                  </label>
                  <label>
                    <span>Email</span>
                    <input type="email" name="email" placeholder="neo@futuremail.com" />
                  </label>
                  <label className="lg:col-span-2">
                    <span>Message</span>
                    <textarea name="message" rows="4" placeholder="Let’s build something extraordinary." />
                  </label>
                  <button type="submit" className="btn-primary w-full lg:w-auto">
                    Initiate Contact
                  </button>
                </form>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer className={`py-10 ${darkMode ? 'bg-slate-950 border-t border-slate-800/60' : 'bg-slate-900 text-white border-t border-slate-800/40'}`}>
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-6 text-center sm:text-left sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-cyan-300">Stay connected</p>
            <p className="text-sm text-slate-400">© 2025 Vivek Yadav</p>
          </div>
          <div className="flex justify-center sm:justify-end gap-4">
            <a href="https://www.linkedin.com/in/vivekya/" className="social-link">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/Vivek-Ya" className="social-link">
              <Github size={20} />
            </a>
            <a href="tel:+918303966648" className="social-link">
              <Phone size={20} />
            </a>
            <a href="mailto:yyyyvivek0911@gmail.com" className="social-link">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>

      <style jsx>{`
        :root {
          --cursor-size: 12px;
        }

        body.light-mode #home {
          background:
            radial-gradient(circle at 18% 14%, rgba(14, 165, 233, 0.22), transparent 58%),
            radial-gradient(circle at 82% 6%, rgba(244, 114, 182, 0.18), transparent 60%),
            radial-gradient(circle at 12% 88%, rgba(34, 197, 94, 0.14), transparent 62%),
            linear-gradient(155deg, #fdf7ff 0%, #e6f7ff 45%, #f9fff2 100%);
        }

        body.light-mode #objective {
          background:
            radial-gradient(circle at 6% 78%, rgba(56, 189, 248, 0.18), transparent 60%),
            radial-gradient(circle at 94% 12%, rgba(236, 72, 153, 0.16), transparent 58%),
            linear-gradient(150deg, #ffffff 0%, #e9fbff 48%, #fff4fe 100%);
        }

        body.light-mode #experience {
          background:
            radial-gradient(circle at 12% 20%, rgba(34, 197, 94, 0.16), transparent 60%),
            radial-gradient(circle at 88% 82%, rgba(14, 165, 233, 0.18), transparent 58%),
            linear-gradient(180deg, #ffffff 0%, #eef5ff 52%, #fff7f3 100%);
        }

        body.light-mode #skills {
          background:
            radial-gradient(circle at 10% 32%, rgba(16, 185, 129, 0.16), transparent 58%),
            radial-gradient(circle at 86% 72%, rgba(14, 165, 233, 0.16), transparent 62%),
            linear-gradient(180deg, #ffffff 0%, #f4fbff 48%, #fff6fa 100%);
        }

        body.light-mode #projects {
          background:
            radial-gradient(circle at 14% 18%, rgba(56, 189, 248, 0.23), transparent 60%),
            radial-gradient(circle at 86% 68%, rgba(34, 197, 94, 0.2), transparent 62%),
            linear-gradient(182deg, #fff8fd 0%, #e8f9ff 54%, #f6fff4 100%);
        }

        body.light-mode #education {
          background:
            radial-gradient(circle at 18% 26%, rgba(99, 102, 241, 0.18), transparent 58%),
            radial-gradient(circle at 82% 84%, rgba(14, 165, 233, 0.18), transparent 60%),
            linear-gradient(178deg, #fffdf8 0%, #eef4ff 52%, #fcf4ff 100%);
        }

        body.light-mode #certifications {
          background:
            radial-gradient(circle at 20% 22%, rgba(14, 165, 233, 0.18), transparent 58%),
            radial-gradient(circle at 84% 78%, rgba(244, 114, 182, 0.18), transparent 60%),
            linear-gradient(180deg, #ffffff 0%, #f2fbff 48%, #fff4fa 100%);
        }

        body.light-mode #about {
          background:
            radial-gradient(circle at 84% 18%, rgba(59, 130, 246, 0.18), transparent 58%),
            radial-gradient(circle at 18% 86%, rgba(45, 212, 191, 0.16), transparent 60%),
            linear-gradient(198deg, #ffffff 0%, #e7f8ff 56%, #fff6f2 100%);
        }

        body.light-mode #contact {
          background:
            radial-gradient(circle at 10% 14%, rgba(56, 189, 248, 0.18), transparent 58%),
            radial-gradient(circle at 90% 74%, rgba(190, 242, 100, 0.16), transparent 62%),
            linear-gradient(180deg, #ffffff 0%, #f3f9ff 48%, #fdf6ff 100%);
        }

        .section-ambient--skills {
          background: radial-gradient(circle at 30% 0%, rgba(34, 211, 238, 0.18), transparent 60%),
            radial-gradient(circle at 68% 100%, rgba(56, 189, 248, 0.16), transparent 65%);
        }

        .section-ambient--education {
          background: radial-gradient(circle at 12% 14%, rgba(59, 130, 246, 0.18), transparent 65%),
            radial-gradient(circle at 88% 32%, rgba(34, 197, 94, 0.18), transparent 65%);
        }

        .section-ambient--objective {
          background: radial-gradient(circle at 50% 0%, rgba(34, 211, 238, 0.18), transparent 60%),
            radial-gradient(circle at 10% 90%, rgba(34, 197, 94, 0.12), transparent 65%);
        }

        .section-kicker {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          padding: 0.6rem 1.4rem;
          border-radius: 9999px;
          border: 1px solid rgba(56, 189, 248, 0.25);
          background: rgba(15, 23, 42, 0.55);
          font-size: 0.7rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(226, 232, 240, 0.8);
        }

        body.light-mode .section-kicker {
          background: rgba(255, 255, 255, 0.85);
          color: rgba(15, 23, 42, 0.72);
        }

        .reveal-on-scroll {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .reveal-on-scroll.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .objective-card {
          position: relative;
          padding: 3rem 3.5rem;
          border-radius: 2rem;
          border: 1px solid rgba(56, 189, 248, 0.28);
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(24px);
          display: grid;
          gap: 1.6rem;
          box-shadow: 0 35px 65px rgba(14, 165, 233, 0.2);
        }

        body.light-mode .objective-card {
          background:
            radial-gradient(circle at 90% 5%, rgba(56, 189, 248, 0.22), transparent 65%),
            radial-gradient(circle at 4% 96%, rgba(34, 197, 94, 0.2), transparent 62%),
            linear-gradient(145deg, rgba(255, 255, 255, 0.97), rgba(229, 249, 255, 0.9));
          border-color: rgba(148, 163, 184, 0.4);
          box-shadow: 0 38px 70px rgba(148, 197, 253, 0.22);
          color: rgba(15, 23, 42, 0.9);
        }

        .objective-heading {
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(226, 232, 240, 0.9);
        }

        body.light-mode .objective-heading {
          color: rgba(15, 23, 42, 0.88);
          text-shadow: 0 6px 18px rgba(15, 23, 42, 0.12);
        }

        .objective-card p {
          font-size: 1.05rem;
          line-height: 1.9;
          color: rgba(226, 232, 240, 0.82);
        }

        body.light-mode .objective-card p {
          color: rgba(51, 65, 85, 0.85);
        }

        .timeline {
          display: grid;
          gap: 3.5rem;
        }

        .timeline-item {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 2rem;
          align-items: start;
        }

        .timeline-marker {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.2rem;
        }

        .company-logo,
        .education-icon {
          width: 74px;
          height: 74px;
          border-radius: 1.3rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(56, 189, 248, 0.35);
          background: rgba(15, 23, 42, 0.7);
          font-size: 1.4rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(226, 232, 240, 0.85);
          box-shadow: 0 25px 45px rgba(14, 165, 233, 0.2);
          overflow: hidden;
        }

        .company-logo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .company-logo.placeholder {
          font-weight: 600;
          background: linear-gradient(140deg, rgba(34, 211, 238, 0.22), rgba(14, 165, 233, 0.08));
        }

        body.light-mode .company-logo,
        body.light-mode .education-icon {
          background: rgba(255, 255, 255, 0.95);
          color: rgba(15, 23, 42, 0.82);
        }

        .timeline-line {
          flex: 1;
          width: 2px;
          background: linear-gradient(180deg, rgba(34, 211, 238, 0.18), transparent);
        }

        .timeline-item:last-child .timeline-line {
          display: none;
        }

        .education-logo {
          border-radius: 1.6rem;
        }

        .timeline-card {
          position: relative;
          padding: 2.2rem;
          border-radius: 1.8rem;
          border: 1px solid rgba(56, 189, 248, 0.25);
          background: rgba(15, 23, 42, 0.68);
          backdrop-filter: blur(24px);
          display: grid;
          gap: 1.6rem;
          box-shadow: 0 35px 65px rgba(15, 118, 110, 0.18);
        }

        body.light-mode .timeline-card {
          background: rgba(255, 255, 255, 0.9);
          border-color: rgba(148, 163, 184, 0.35);
          box-shadow: 0 20px 40px rgba(148, 163, 184, 0.18);
        }

        .timeline-card-header {
          display: grid;
          gap: 0.6rem;
        }

        .timeline-card-title {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 0.8rem;
          justify-content: space-between;
        }

        .job-title {
          font-size: 1.1rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(226, 232, 240, 0.92);
          transition: color 0.3s ease, text-shadow 0.3s ease;
        }

        .job-title:hover {
          color: rgba(34, 211, 238, 0.95);
          text-shadow: 0 0 25px rgba(34, 211, 238, 0.3);
        }

        body.light-mode .job-title {
          color: rgba(15, 23, 42, 0.85);
        }

        .job-duration {
          font-size: 0.75rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(148, 163, 184, 0.85);
        }

        .job-company {
          font-size: 0.95rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(148, 163, 184, 0.85);
        }

        .job-location {
          font-size: 0.8rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(100, 116, 139, 0.8);
        }

        body.light-mode .job-duration {
          color: rgba(15, 23, 42, 0.82);
        }

        body.light-mode .job-company,
        body.light-mode .job-location {
          color: rgba(71, 85, 105, 0.8);
        }

        .education-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.3s ease, transform 0.3s ease;
        }

        .education-card:hover .education-meta,
        .education-card:focus-within .education-meta {
          opacity: 1;
          transform: translateY(0);
        }

        .education-chip {
          background: rgba(34, 211, 238, 0.12);
        }

        body.light-mode .education-chip {
          background: rgba(14, 165, 233, 0.12);
        }

        .timeline-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-top: 0.4rem;
        }

        .chip-compact {
          padding: 0.35rem 0.8rem;
          font-size: 0.65rem;
          letter-spacing: 0.22em;
        }

        .timeline-bullets {
          display: grid;
          gap: 0.8rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .timeline-bullet {
          position: relative;
          padding-left: 1.6rem;
          font-size: 0.95rem;
          line-height: 1.6;
          color: rgba(226, 232, 240, 0.82);
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.45s ease, transform 0.45s ease;
        }

        .timeline-bullet::before {
          content: '';
          position: absolute;
          top: 0.6rem;
          left: 0.35rem;
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: linear-gradient(120deg, rgba(34, 211, 238, 0.9), rgba(59, 130, 246, 0.9));
          box-shadow: 0 0 12px rgba(34, 211, 238, 0.6);
        }

        .timeline-item.is-visible .timeline-bullet {
          opacity: 1;
          transform: translateY(0);
          transition-delay: calc(0.12s * var(--bullet-index, 0));
        }

        body.light-mode .timeline-bullet {
          color: rgba(15, 23, 42, 0.84);
        }

        .timeline--education {
          gap: 3rem;
        }

        .timeline-item--education {
          grid-template-columns: auto 1fr;
        }

        .education-marker .education-icon {
          border-radius: 9999px;
        }

        .education-card {
          background: rgba(15, 23, 42, 0.62);
        }

        body.light-mode .education-card {
          background: rgba(255, 255, 255, 0.9);
        }

        .education-bullets .timeline-bullet::before {
          background: linear-gradient(120deg, rgba(59, 130, 246, 0.9), rgba(45, 212, 191, 0.9));
        }

        .skills-collection {
          display: grid;
          gap: 2.4rem;
        }

        @media (min-width: 1024px) {
          .skills-collection {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        .skill-collection-block {
          position: relative;
          padding: 2.2rem;
          border-radius: 1.8rem;
          border: 1px solid rgba(56, 189, 248, 0.28);
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(20px);
          display: grid;
          gap: 1.4rem;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s ease, transform 0.45s ease, border-color 0.45s ease, box-shadow 0.45s ease;
        }

        .skill-collection-block:hover {
          border-color: rgba(34, 211, 238, 0.45);
          box-shadow: 0 35px 60px rgba(34, 211, 238, 0.18);
        }

        .skill-collection-block.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .skill-collection-header {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .skill-icon {
          width: 3rem;
          height: 3rem;
          border-radius: 1rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(34, 211, 238, 0.12);
          border: 1px solid rgba(34, 211, 238, 0.35);
          color: rgba(226, 232, 240, 0.85);
          box-shadow: 0 18px 32px rgba(34, 211, 238, 0.2);
        }

        body.light-mode .skill-icon {
          background:
            radial-gradient(circle at 72% 18%, rgba(56, 189, 248, 0.22), transparent 62%),
            radial-gradient(circle at 24% 82%, rgba(236, 72, 153, 0.18), transparent 64%),
            linear-gradient(140deg, rgba(255, 255, 255, 0.96), rgba(229, 247, 255, 0.9));
          border-color: rgba(148, 163, 184, 0.4);
          color: #0f172a;
          box-shadow: 0 24px 48px rgba(148, 197, 253, 0.24);
        }

        .skill-collection-title {
          font-size: 1rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(226, 232, 240, 0.9);
        }

        .skill-collection-summary {
          margin-top: 0.35rem;
          font-size: 0.85rem;
          line-height: 1.6;
          color: rgba(148, 163, 184, 0.85);
        }

        .skill-collection-list {
          display: grid;
          gap: 0.8rem;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .skill-collection-item {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.65rem 1rem;
          border-radius: 9999px;
          border: 1px solid rgba(34, 211, 238, 0.25);
          background: rgba(15, 23, 42, 0.55);
          color: rgba(226, 232, 240, 0.85);
          font-size: 0.85rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          transition: border-color 0.3s ease, transform 0.3s ease;
        }

        .skill-collection-item:hover,
        .skill-collection-item:focus-visible {
          border-color: rgba(34, 197, 94, 0.5);
          transform: translateY(-2px);
        }

        .skill-dot {
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: linear-gradient(120deg, rgba(34, 211, 238, 0.9), rgba(59, 130, 246, 0.9));
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.4);
        }

        body.light-mode .skill-collection-block {
          background: rgba(255, 255, 255, 0.95);
          border-color: rgba(148, 163, 184, 0.3);
          box-shadow: 0 20px 40px rgba(148, 163, 184, 0.18);
        }

        body.light-mode .skill-collection-title {
          color: rgba(15, 23, 42, 0.85);
        }

        body.light-mode .skill-collection-summary {
          color: rgba(71, 85, 105, 0.82);
        }

        body.light-mode .skill-collection-item {
          background: rgba(255, 255, 255, 0.92);
          color: rgba(15, 23, 42, 0.75);
          border-color: rgba(148, 163, 184, 0.35);
        }

        body.light-mode .skill-collection-item:hover,
        body.light-mode .skill-collection-item:focus-visible {
          border-color: rgba(34, 197, 94, 0.45);
        }

        .neon-logo {
          letter-spacing: 0.65em;
          color: var(--neon-cyan);
          text-shadow: 0 0 18px rgba(34, 211, 238, 0.65);
        }

        .nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.6rem 1.3rem;
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.35em;
          border-radius: 9999px;
          border: 1px solid rgba(56, 189, 248, 0.25);
          color: rgba(226, 232, 240, 0.65);
          background: rgba(15, 23, 42, 0.35);
          overflow: hidden;
          transition: color 0.3s ease, border-color 0.3s ease, background 0.3s ease;
        }

        body.light-mode .nav-link {
          background: rgba(255, 255, 255, 0.85);
          color: rgba(15, 23, 42, 0.65);
        }

        body.light-mode .nav-toggle {
          border-color: rgba(14, 165, 233, 0.45);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, rgba(34, 211, 238, 0.6), rgba(59, 130, 246, 0.6));
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: -1;
        }

        .nav-link:hover,
        .nav-link:focus-visible {
          color: #0f172a;
        }

        .nav-link:hover::after,
        .nav-link:focus-visible::after {
          opacity: 1;
        }

        .nav-link-active {
          color: #0f172a;
          border-color: rgba(34, 197, 94, 0.5);
        }

        .nav-link-active::after {
          opacity: 1;
          background: linear-gradient(120deg, rgba(34, 211, 238, 0.9), rgba(34, 197, 94, 0.9));
        }

        .nav-toggle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 2.8rem;
          height: 2.8rem;
          border-radius: 9999px;
        }

        .toggle-emoji {
          font-size: 1.2rem;
          line-height: 1;
        }

        .brand-name {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding: 0.6rem 1.4rem;
          border-radius: 9999px;
          border: 1px solid rgba(56, 189, 248, 0.35);
          background: rgba(15, 23, 42, 0.6);
          font-size: 0.85rem;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: rgba(226, 232, 240, 0.9);
          transition: transform 0.4s ease, letter-spacing 0.4s ease, text-shadow 0.4s ease, border-color 0.4s ease;
        }

        .brand-name:hover,
        .brand-name:focus-visible {
          transform: translateY(-2px) scale(1.02);
          letter-spacing: 0.6em;
          text-shadow: 0 0 25px rgba(34, 211, 238, 0.6);
          border-color: rgba(34, 211, 238, 0.55);
        }

        body.light-mode .brand-name {
          background: rgba(255, 255, 255, 0.9);
          color: rgba(15, 23, 42, 0.8);
        }

        .layer-gradient {
          position: absolute;
          inset: -30%;
          background: radial-gradient(circle at top, rgba(59, 130, 246, 0.25), transparent 65%);
          filter: blur(40px);
        }

        .layer-grid {
          position: absolute;
          inset: 0;
          background-image: linear-gradient(rgba(14, 116, 144, 0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14, 116, 144, 0.12) 1px, transparent 1px);
          background-size: 70px 70px;
          opacity: 0.4;
        }

        .layer-stars {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(148, 163, 184, 0.45) 1px, transparent 1px);
          background-size: 2px 2px;
          opacity: 0.35;
        }

        .floating-orb {
          position: absolute;
          width: 260px;
          height: 260px;
          border-radius: 9999px;
          filter: blur(12px);
          opacity: 0.4;
          animation: float 8s ease-in-out infinite;
        }

        .orb-left {
          top: 12%;
          left: -5%;
          background: radial-gradient(circle, rgba(34, 211, 238, 0.7), transparent 65%);
        }

        .orb-right {
          bottom: 10%;
          right: -6%;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.65), transparent 65%);
          animation-delay: -2.5s;
        }

        .hero-ident {
          display: grid;
          gap: 1rem;
        }

        .hero-kicker {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.6rem 1.4rem;
          border-radius: 9999px;
          border: 1px solid rgba(34, 211, 238, 0.45);
          background: rgba(15, 23, 42, 0.55);
          font-size: 0.7rem;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: rgba(226, 232, 240, 0.82);
          width: fit-content;
          margin-inline: auto;
        }

        .hero-kicker-dot {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: rgba(34, 211, 238, 0.8);
          box-shadow: 0 0 18px rgba(34, 211, 238, 0.8);
          animation: pulse 1.6s ease-in-out infinite;
        }

        .hero-name {
          position: relative;
          font-size: clamp(2.6rem, 6vw, 4.2rem);
          font-weight: 800;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(226, 232, 240, 0.95);
          transition: transform 0.4s ease, text-shadow 0.4s ease, letter-spacing 0.4s ease;
        }

        .hero-name span {
          color: transparent;
          background: linear-gradient(120deg, rgba(34, 211, 238, 0.95), rgba(59, 130, 246, 0.95));
          -webkit-background-clip: text;
          background-clip: text;
        }

        .hero-name:hover,
        .hero-name:focus-visible {
          transform: translateY(-6px);
          text-shadow: 0 0 35px rgba(34, 211, 238, 0.45);
          letter-spacing: 0.24em;
        }

        .hero-role {
          font-size: 1.1rem;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: rgba(148, 163, 184, 0.9);
        }

        body.light-mode .hero-kicker {
          background: rgba(255, 255, 255, 0.9);
          color: rgba(15, 23, 42, 0.72);
        }

        body.light-mode .hero-name {
          color: rgba(15, 23, 42, 0.88);
        }

        body.light-mode .hero-role {
          color: rgba(71, 85, 105, 0.78);
        }

        .contact-quick-links {
          display: grid;
          gap: 0.8rem;
          margin: 1.5rem 0;
        }

        @media (min-width: 640px) {
          .contact-quick-links {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          .hero-kicker {
            margin-inline: 0;
          }
        }

        .contact-quick-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.85rem 1.4rem;
          border-radius: 1.4rem;
          border: 1px solid rgba(34, 211, 238, 0.35);
          background: rgba(15, 23, 42, 0.65);
          color: rgba(226, 232, 240, 0.88);
          font-size: 0.85rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
        }

        .contact-quick-link:hover,
        .contact-quick-link:focus-visible {
          transform: translateY(-3px);
          border-color: rgba(34, 197, 94, 0.5);
          color: rgba(34, 197, 94, 0.85);
          box-shadow: 0 18px 35px rgba(34, 211, 238, 0.18);
        }

        .contact-quick-link:active {
          transform: scale(0.98);
        }

        body.light-mode .contact-quick-link {
          background: rgba(255, 255, 255, 0.95);
          color: rgba(15, 23, 42, 0.8);
        }

        .btn-primary {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.9rem 2.6rem;
          border-radius: 9999px;
          font-size: 0.85rem;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: #0f172a;
          background: linear-gradient(120deg, rgba(34, 211, 238, 0.9), rgba(59, 130, 246, 0.9));
          border: none;
          box-shadow: 0 0 45px rgba(34, 211, 238, 0.35);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .btn-primary:hover,
        .btn-primary:focus-visible {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 20px 55px rgba(34, 211, 238, 0.3);
        }

        .btn-ghost {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.85rem 2.4rem;
          border-radius: 9999px;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          font-size: 0.75rem;
          color: rgba(226, 232, 240, 0.85);
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid rgba(56, 189, 248, 0.4);
          transition: background 0.3s ease, color 0.3s ease;
        }

        .btn-ghost:hover,
        .btn-ghost:focus-visible {
          color: #0f172a;
          background: rgba(226, 232, 240, 0.9);
        }

        body.light-mode .btn-ghost {
          background: rgba(255, 255, 255, 0.85);
          color: #0f172a;
        }

        .stat-pill {
          display: grid;
          gap: 0.4rem;
          padding: 1rem 1.2rem;
          border-radius: 1.2rem;
          border: 1px solid rgba(34, 211, 238, 0.25);
          background: rgba(15, 23, 42, 0.45);
          text-align: left;
        }

        .stat-pill span {
          color: rgba(203, 213, 225, 0.9);
        }

        .stat-pill strong {
          font-size: 0.85rem;
          letter-spacing: 0.12em;
          color: rgba(248, 250, 252, 0.92);
        }

        body.light-mode .stat-pill {
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.94), rgba(229, 249, 255, 0.88));
          border-color: rgba(148, 163, 184, 0.4);
          box-shadow: 0 18px 38px rgba(148, 197, 253, 0.18);
        }

        body.light-mode .stat-pill span {
          color: rgba(71, 85, 105, 0.85);
        }

        body.light-mode .stat-pill strong {
          color: rgba(15, 23, 42, 0.85);
        }

        .holographic-shell {
          position: relative;
          padding: 2.8rem;
          border-radius: 2rem;
          background: linear-gradient(160deg, rgba(15, 23, 42, 0.8), rgba(15, 118, 110, 0.2));
          border: 1px solid rgba(34, 211, 238, 0.25);
          backdrop-filter: blur(24px);
          overflow: hidden;
        }

        body.light-mode .holographic-shell {
          background:
            radial-gradient(circle at 88% 12%, rgba(147, 197, 253, 0.45), transparent 68%),
            radial-gradient(circle at 12% 88%, rgba(45, 212, 191, 0.28), transparent 64%),
            linear-gradient(160deg, rgba(255, 255, 255, 0.96), rgba(224, 247, 250, 0.9));
          border-color: rgba(148, 163, 184, 0.42);
          box-shadow: 0 42px 80px rgba(148, 197, 253, 0.24);
        }

        .floating-panel {
          position: relative;
          padding: 1.6rem;
          border-radius: 1.5rem;
          background: rgba(3, 7, 18, 0.72);
          border: 1px solid rgba(14, 165, 233, 0.3);
          margin-bottom: 1.4rem;
          box-shadow: 0 35px 60px rgba(15, 118, 110, 0.18);
        }

        body.light-mode .floating-panel {
          background:
            radial-gradient(circle at 85% 15%, rgba(56, 189, 248, 0.18), transparent 60%),
            linear-gradient(150deg, rgba(255, 255, 255, 0.95), rgba(224, 242, 254, 0.88));
          border-color: rgba(148, 163, 184, 0.4);
          box-shadow: 0 32px 70px rgba(148, 197, 253, 0.22);
        }

        .floating-panel-primary {
          transform: rotateX(12deg) rotateY(-8deg);
          transform-style: preserve-3d;
        }

        .floating-panel-secondary {
          transform: rotateX(8deg) rotateY(6deg);
          transform-style: preserve-3d;
        }

        .panel-label {
          font-size: 0.65rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(203, 213, 225, 0.9);
        }

        body.light-mode .panel-label {
          color: rgba(71, 85, 105, 0.85);
        }

        .panel-value {
          font-size: 1.1rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: rgba(248, 250, 252, 0.96);
        }

        body.light-mode .panel-value {
          color: rgba(15, 23, 42, 0.85);
        }

        .panel-sub {
          font-size: 0.75rem;
          color: rgba(203, 213, 225, 0.88);
        }

        body.light-mode .panel-sub {
          color: rgba(100, 116, 139, 0.85);
        }

        .floating-sphere {
          position: absolute;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.7), transparent 70%);
          filter: blur(6px);
          opacity: 0.5;
          animation: orbit 12s ease-in-out infinite;
        }

        body.light-mode .floating-sphere {
          background: radial-gradient(circle, rgba(56, 189, 248, 0.5), transparent 70%);
        }

        .sphere-one {
          width: 100px;
          height: 100px;
          top: -30px;
          right: 18%;
        }

        .sphere-two {
          width: 140px;
          height: 140px;
          bottom: -40px;
          left: 12%;
          animation-delay: -4s;
        }

        .hologram-grid {
          position: absolute;
          inset: 0;
          background: linear-gradient(transparent, rgba(56, 189, 248, 0.18));
          mask-image: linear-gradient(to bottom, transparent 10%, black 35%, black 80%, transparent 100%);
        }

        .scroll-indicator {
          position: absolute;
          bottom: 14px;
          left: 50%;
          transform: translateX(-50%);
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
          color: rgba(148, 163, 184, 0.8);
          font-size: 0.7rem;
          letter-spacing: 0.4em;
          text-transform: uppercase;
        }

        .scroll-indicator span {
          width: 1px;
          height: 30px;
          background: linear-gradient(to bottom, rgba(34, 211, 238, 0.6), transparent);
          animation: pulse 1.8s ease-in-out infinite;
        }

        .icon-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 2.6rem;
          height: 2.6rem;
          border-radius: 0.75rem;
          background: rgba(56, 189, 248, 0.12);
          border: 1px solid rgba(56, 189, 248, 0.4);
          color: rgba(226, 232, 240, 0.85);
        }

        .heading-beam {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, rgba(56, 189, 248, 0.6), transparent);
        }

        .tech-holo {
          position: relative;
          padding: 2rem 1.2rem;
          border-radius: 1.5rem;
          border: 1px solid rgba(56, 189, 248, 0.35);
          background: rgba(15, 23, 42, 0.55);
          text-align: center;
          overflow: hidden;
          transform-style: preserve-3d;
          transition: transform 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease;
        }

        body.light-mode .tech-holo {
          background:
            radial-gradient(circle at 75% 18%, rgba(56, 189, 248, 0.18), transparent 60%),
            linear-gradient(150deg, rgba(255, 255, 255, 0.95), rgba(228, 248, 255, 0.9));
          border-color: rgba(148, 163, 184, 0.38);
          box-shadow: 0 28px 60px rgba(148, 197, 253, 0.2);
        }

        .tech-holo:hover {
          transform: translateY(-8px) rotateX(4deg) rotateY(-6deg);
          border-color: rgba(34, 197, 94, 0.6);
          box-shadow: 0 25px 45px rgba(34, 197, 94, 0.25);
        }

        .tech-icon {
          font-size: 2.6rem;
        }

        .tech-name {
          margin-top: 1.2rem;
          font-size: 0.85rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(226, 232, 240, 0.7);
        }

        body.light-mode .tech-name {
          color: #0f172a;
        }

        .tech-glare {
          position: absolute;
          inset: -40% -25% auto;
          height: 65%;
          background: linear-gradient(120deg, rgba(34, 211, 238, 0.4), transparent 65%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .tech-holo:hover .tech-glare {
          opacity: 0.8;
        }

        .tech-beam {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 80%;
          height: 2px;
          transform: translateX(-50%);
          background: linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.7), transparent);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .tech-holo:hover .tech-beam {
          opacity: 1;
        }

        .project-card {
          position: relative;
          padding: 2.6rem 2.3rem;
          border-radius: 1.9rem;
          border: 1px solid rgba(56, 189, 248, 0.25);
          backdrop-filter: blur(18px);
          overflow: hidden;
          transition: transform 0.5s ease, border-color 0.4s ease, box-shadow 0.4s ease;
        }

        body.light-mode .project-card {
          background: rgba(255, 255, 255, 0.94);
          border-color: rgba(15, 23, 42, 0.08);
          box-shadow: 0 28px 60px rgba(15, 23, 42, 0.12);
        }

        body.light-mode .project-card .futuristic-subheading {
          color: #0f172a;
          text-shadow: 0 18px 32px rgba(15, 23, 42, 0.14);
        }

        body.light-mode .project-card .link-glow,
        body.light-mode .project-card .chip {
          color: #0f172a;
        }

        .project-card:hover {
          transform: translateY(-12px) rotateX(6deg) rotateY(-4deg);
          border-color: rgba(34, 197, 94, 0.55);
          box-shadow: 0 45px 75px rgba(34, 197, 94, 0.25);
        }

        .coming-soon-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.4rem 0.9rem;
          margin-bottom: 0.9rem;
          border-radius: 9999px;
          border: 1px solid rgba(236, 72, 153, 0.4);
          background: linear-gradient(135deg, rgba(236, 72, 153, 0.45), rgba(56, 189, 248, 0.45));
          color: rgba(248, 250, 252, 0.9);
          font-size: 0.6rem;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          box-shadow: 0 20px 38px rgba(236, 72, 153, 0.22);
        }

        body.light-mode .coming-soon-badge {
          border-color: rgba(236, 72, 153, 0.35);
          background: linear-gradient(135deg, rgba(236, 72, 153, 0.22), rgba(56, 189, 248, 0.24));
          color: #0f172a;
          box-shadow: 0 20px 40px rgba(236, 72, 153, 0.18);
        }

        .coming-soon-note {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.4rem 0.8rem;
          border-radius: 9999px;
          border: 1px dashed rgba(236, 72, 153, 0.5);
          color: rgba(226, 232, 240, 0.8);
          letter-spacing: 0.28em;
          text-transform: uppercase;
        }

        body.light-mode .coming-soon-note {
          color: rgba(71, 85, 105, 0.85);
          border-color: rgba(236, 72, 153, 0.35);
          background: rgba(255, 255, 255, 0.9);
        }

        .project-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top right, rgba(34, 211, 238, 0.25), transparent);
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .project-card:hover .project-glow {
          opacity: 1;
        }

        .project-inner {
          position: relative;
          display: grid;
          gap: 1.8rem;
        }

        .project-meta {
          display: grid;
          gap: 1rem;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }

        .project-card:hover .project-meta,
        .project-card:focus-within .project-meta {
          opacity: 1;
          transform: translateY(0);
        }

        .project-avatar {
          position: relative;
          width: 74px;
          height: 74px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 2.6rem;
          border-radius: 1.2rem;
          background: rgba(34, 211, 238, 0.12);
          border: 1px solid rgba(34, 211, 238, 0.4);
        }

        .avatar-glow {
          position: absolute;
          inset: -20%;
          background: radial-gradient(circle, rgba(34, 211, 238, 0.55), transparent 70%);
          filter: blur(10px);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .project-card:hover .avatar-glow {
          opacity: 0.9;
        }

        .chip {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          border: 1px solid rgba(34, 211, 238, 0.35);
          background: rgba(15, 23, 42, 0.6);
          font-size: 0.7rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
        }

        body.light-mode .chip {
          background: rgba(255, 255, 255, 0.9);
          color: #0f172a;
        }

        .link-glow {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.45rem 0.9rem;
          border-radius: 9999px;
          border: 1px solid rgba(34, 211, 238, 0.25);
          color: rgba(226, 232, 240, 0.85);
          transition: border-color 0.3s ease, color 0.3s ease, transform 0.3s ease;
        }

        .link-glow:hover,
        .link-glow:focus-visible {
          border-color: rgba(34, 197, 94, 0.5);
          color: rgba(34, 197, 94, 0.9);
          transform: translateY(-3px);
        }

        body.light-mode .link-glow {
          color: #0f172a;
        }

        .project-detail {
          background: radial-gradient(circle at top, rgba(34, 211, 238, 0.12), transparent 50%);
        }

        .project-detail-dark {
          background-color: #020617;
        }

        .project-detail-light {
          background-color: #f1f5f9;
        }

        .project-detail-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .detail-panel {
          padding: 2rem;
          border-radius: 1.5rem;
          border: 1px solid rgba(34, 211, 238, 0.25);
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(24px);
        }

        .detail-panel p {
          color: rgba(226, 232, 240, 0.8);
        }

        .detail-gallery {
          display: grid;
          gap: 1.8rem;
          grid-template-columns: minmax(0, 1fr);
        }

        .project-detail-light .detail-panel {
          background:
            radial-gradient(circle at 90% 10%, rgba(56, 189, 248, 0.18), transparent 60%),
            linear-gradient(150deg, rgba(255, 255, 255, 0.94), rgba(229, 244, 255, 0.88));
          border-color: rgba(148, 163, 184, 0.4);
          box-shadow: 0 32px 70px rgba(148, 197, 253, 0.22);
        }

        .project-detail-light .detail-panel p {
          color: #1f2937;
        }

        .feature-chip {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          padding: 1rem 1.2rem;
          border-radius: 1.2rem;
          border: 1px solid rgba(34, 211, 238, 0.2);
          background: rgba(15, 23, 42, 0.6);
          color: rgba(226, 232, 240, 0.8);
        }

        .project-detail-light .feature-chip {
          background: rgba(255, 255, 255, 0.92);
          color: #0f172a;
          border-color: rgba(59, 130, 246, 0.25);
        }

        .feature-icon {
          color: rgba(34, 211, 238, 0.7);
          margin-top: 0.2rem;
        }

        .detail-figure {
          position: relative;
          border-radius: 1.5rem;
          overflow: hidden;
          border: 1px solid rgba(34, 211, 238, 0.25);
          background: rgba(2, 6, 23, 0.8);
          box-shadow: 0 45px 65px rgba(15, 118, 110, 0.2);
        }

        .project-detail-light .detail-figure {
          background:
            radial-gradient(circle at 12% 18%, rgba(236, 72, 153, 0.18), transparent 62%),
            linear-gradient(160deg, rgba(255, 255, 255, 0.94), rgba(226, 248, 255, 0.88));
          border-color: rgba(148, 163, 184, 0.38);
          box-shadow: 0 40px 75px rgba(148, 197, 253, 0.22);
        }

        .detail-image {
          width: 100%;
          display: block;
          transform-origin: center;
          transition: transform 0.5s ease;
        }

        .detail-figure:hover .detail-image {
          transform: scale(1.04);
        }

        .detail-caption {
          padding: 1.6rem 2rem 2rem;
          display: grid;
          gap: 0.6rem;
          color: rgba(226, 232, 240, 0.85);
        }

        .project-detail-light .detail-caption {
          color: #0f172a;
        }

        .link-card {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.85rem 1.6rem;
          border-radius: 9999px;
          border: 1px solid rgba(34, 211, 238, 0.3);
          background: rgba(15, 23, 42, 0.65);
          color: rgba(226, 232, 240, 0.85);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-size: 0.68rem;
          transition: border-color 0.3s ease, transform 0.3s ease;
        }

        .project-detail-light .link-card {
          background: rgba(255, 255, 255, 0.92);
          color: #0f172a;
        }

        .link-card:hover {
          border-color: rgba(34, 197, 94, 0.6);
          transform: translateY(-4px);
        }

        .link-live {
          border-color: rgba(59, 130, 246, 0.4);
        }

        .back-to-projects {
          align-self: flex-start;
          margin-top: 3rem;
        }

        .project-tech {
          display: grid;
          gap: 0.8rem;
        }

        .project-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }

        .credential-card {
          position: relative;
          display: grid;
          gap: 1rem;
          padding: 2rem;
          border-radius: 1.5rem;
          border: 1px solid rgba(56, 189, 248, 0.25);
          background: rgba(15, 23, 42, 0.6);
          text-decoration: none;
          color: inherit;
          overflow: hidden;
          transition: transform 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease;
        }

        body.light-mode .credential-card {
          background:
            radial-gradient(circle at 85% 15%, rgba(244, 114, 182, 0.16), transparent 62%),
            radial-gradient(circle at 12% 88%, rgba(56, 189, 248, 0.18), transparent 60%),
            linear-gradient(155deg, rgba(255, 255, 255, 0.97), rgba(226, 247, 255, 0.9));
          border-color: rgba(56, 189, 248, 0.35);
          color: #0f172a;
          box-shadow: 0 26px 56px rgba(148, 197, 253, 0.22);
        }

        body.light-mode .credential-card .futuristic-subheading {
          color: #0f172a;
        }

        body.light-mode .credential-card .text-cyan-300 {
          color: #0e7490;
        }

        body.light-mode .credential-card .text-slate-400 {
          color: #475569;
        }

        body.light-mode .credential-card .credential-icon {
          color: #0f172a;
          text-shadow: 0 18px 32px rgba(14, 165, 233, 0.18);
        }

        body.light-mode .credential-card .heading-beam {
          background: linear-gradient(90deg, rgba(14, 165, 233, 0.55), transparent);
        }

        .credential-card:hover {
          transform: translateY(-8px) scale(1.01);
          border-color: rgba(34, 197, 94, 0.45);
          box-shadow: 0 30px 55px rgba(34, 197, 94, 0.2);
        }

        .credential-icon {
          font-size: 3rem;
        }

        .about-panel {
          padding: 2rem;
          border-radius: 1.5rem;
          border: 1px solid rgba(56, 189, 248, 0.25);
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(18px);
          display: grid;
          gap: 1.2rem;
          color: rgba(226, 232, 240, 0.75);
        }

        body.light-mode .about-panel {
          background:
            radial-gradient(circle at 88% 18%, rgba(56, 189, 248, 0.18), transparent 60%),
            linear-gradient(160deg, rgba(255, 255, 255, 0.94), rgba(227, 247, 255, 0.88));
          border-color: rgba(148, 163, 184, 0.35);
          box-shadow: 0 30px 60px rgba(148, 197, 253, 0.22);
          color: #0f172a;
        }

        .about-orb {
          position: absolute;
          top: -60px;
          right: -80px;
          width: 240px;
          height: 240px;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(34, 211, 238, 0.5), transparent 70%);
          filter: blur(12px);
          opacity: 0.6;
          animation: orbit 10s ease-in-out infinite;
        }

        .about-card {
          position: relative;
          padding: 2.2rem;
          border-radius: 1.6rem;
          border: 1px solid rgba(59, 130, 246, 0.3);
          background: rgba(15, 23, 42, 0.75);
          backdrop-filter: blur(18px);
          box-shadow: 0 35px 60px rgba(59, 130, 246, 0.25);
        }

        body.light-mode .about-card {
          background:
            radial-gradient(circle at 86% 24%, rgba(59, 130, 246, 0.18), transparent 64%),
            radial-gradient(circle at 12% 84%, rgba(45, 212, 191, 0.18), transparent 62%),
            linear-gradient(155deg, rgba(255, 255, 255, 0.95), rgba(228, 248, 255, 0.9));
          border-color: rgba(148, 163, 184, 0.42);
          box-shadow: 0 34px 70px rgba(148, 197, 253, 0.24);
          color: #0f172a;
        }

        .about-card h3 {
          font-size: 0.85rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          margin-bottom: 1.2rem;
          color: rgba(148, 163, 184, 0.9);
        }

        body.light-mode .about-card h3 {
          color: rgba(71, 85, 105, 0.8);
        }

        .about-card ul {
          display: grid;
          gap: 0.8rem;
          color: rgba(226, 232, 240, 0.85);
          font-size: 0.9rem;
        }

        body.light-mode .about-card ul {
          color: rgba(51, 65, 85, 0.85);
        }

        .contact-card {
          position: relative;
          padding: 2.4rem;
          border-radius: 1.8rem;
          border: 1px solid rgba(56, 189, 248, 0.25);
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(20px);
          display: grid;
          gap: 1.4rem;
        }

        body.light-mode .contact-card {
          background:
            radial-gradient(circle at 85% 20%, rgba(56, 189, 248, 0.18), transparent 62%),
            radial-gradient(circle at 14% 88%, rgba(190, 242, 100, 0.16), transparent 60%),
            linear-gradient(160deg, rgba(255, 255, 255, 0.95), rgba(229, 248, 255, 0.9));
          border-color: rgba(148, 163, 184, 0.35);
          box-shadow: 0 32px 70px rgba(148, 197, 253, 0.22);
          color: #0f172a;
        }

        .contact-card h3 {
          font-size: 0.85rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(148, 163, 184, 0.9);
        }

        .contact-card p {
          color: rgba(226, 232, 240, 0.75);
        }

        body.light-mode .contact-card p {
          color: rgba(71, 85, 105, 0.82);
        }

        .contact-links {
          display: grid;
          gap: 0.9rem;
        }

        .contact-links a {
          display: inline-flex;
          align-items: center;
          gap: 0.8rem;
          padding: 0.85rem 1.2rem;
          border-radius: 9999px;
          border: 1px solid rgba(34, 211, 238, 0.25);
          color: rgba(226, 232, 240, 0.85);
          transition: border-color 0.3s ease, color 0.3s ease, transform 0.3s ease;
        }

        body.light-mode .contact-links a {
          color: #0f172a;
        }

        .contact-links a:hover {
          border-color: rgba(34, 197, 94, 0.5);
          color: rgba(34, 197, 94, 0.9);
        }

        .contact-links a:active {
          transform: scale(0.97);
        }

        .contact-pulse {
          position: absolute;
          inset: -35% auto auto -35%;
          width: 220px;
          height: 220px;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(34, 211, 238, 0.45), transparent 70%);
          opacity: 0.6;
          filter: blur(10px);
          animation: pulse 2.4s ease-in-out infinite;
        }

        .contact-form {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.4rem;
          padding: 2.4rem;
          border-radius: 1.8rem;
          border: 1px solid rgba(56, 189, 248, 0.25);
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(20px);
        }

        body.light-mode .contact-form {
          background:
            radial-gradient(circle at 90% 10%, rgba(56, 189, 248, 0.16), transparent 60%),
            linear-gradient(155deg, rgba(255, 255, 255, 0.95), rgba(229, 247, 255, 0.9));
          border-color: rgba(148, 163, 184, 0.35);
          box-shadow: 0 30px 65px rgba(148, 197, 253, 0.22);
        }

        .contact-form label {
          display: grid;
          gap: 0.6rem;
          font-size: 0.7rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(148, 163, 184, 0.9);
        }

        body.light-mode .contact-form label {
          color: rgba(15, 23, 42, 0.78);
        }

        .contact-form input,
        .contact-form textarea {
          padding: 0.9rem 1.2rem;
          border-radius: 1rem;
          border: 1px solid rgba(148, 163, 184, 0.3);
          background: rgba(15, 23, 42, 0.75);
          color: rgba(226, 232, 240, 0.9);
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .contact-form input::placeholder,
        .contact-form textarea::placeholder {
          color: rgba(148, 163, 184, 0.65);
        }

        body.light-mode .contact-form input,
        body.light-mode .contact-form textarea {
          background: rgba(248, 250, 252, 0.95);
          color: #0f172a;
        }

        body.light-mode .contact-form input::placeholder,
        body.light-mode .contact-form textarea::placeholder {
          color: rgba(71, 85, 105, 0.7);
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border-color: rgba(34, 211, 238, 0.8);
          box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.2);
        }

        .social-link {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 9999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(56, 189, 248, 0.35);
          color: rgba(148, 163, 184, 0.85);
          transition: border-color 0.3s ease, color 0.3s ease, transform 0.3s ease;
        }

        .social-link:hover {
          border-color: rgba(34, 197, 94, 0.5);
          color: rgba(34, 197, 94, 0.9);
          transform: translateY(-3px);
        }

        .social-link:active {
          transform: scale(0.92);
        }

        .contact-toast {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 60;
          pointer-events: none;
          animation: toast-fade-in 0.4s ease, toast-fade-out 0.4s ease 3.6s forwards;
        }

        .contact-toast-inner {
          display: flex;
          gap: 1rem;
          align-items: center;
          padding: 1.4rem 1.9rem;
          border-radius: 1.5rem;
          backdrop-filter: blur(16px);
        }

        .contact-toast--success .contact-toast-inner {
          border: 1px solid rgba(56, 189, 248, 0.45);
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(34, 211, 238, 0.32));
          box-shadow: 0 38px 65px rgba(14, 165, 233, 0.28);
        }

        .contact-toast--error .contact-toast-inner {
          border: 1px solid rgba(248, 113, 113, 0.55);
          background: linear-gradient(135deg, rgba(31, 41, 55, 0.94), rgba(248, 113, 113, 0.22));
          box-shadow: 0 38px 65px rgba(239, 68, 68, 0.24);
        }

        body.light-mode .contact-toast--success .contact-toast-inner {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.94), rgba(224, 247, 250, 0.9));
          color: #0f172a;
          border-color: rgba(14, 165, 233, 0.55);
          box-shadow: 0 38px 65px rgba(148, 197, 253, 0.26);
        }

        body.light-mode .contact-toast--error .contact-toast-inner {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.96), rgba(254, 226, 226, 0.92));
          color: #0f172a;
          border-color: rgba(248, 113, 113, 0.6);
          box-shadow: 0 38px 65px rgba(252, 165, 165, 0.22);
        }

        .contact-toast-icon {
          font-size: 1.6rem;
          filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.6));
        }

        .contact-toast--error .contact-toast-icon {
          filter: drop-shadow(0 0 12px rgba(248, 113, 113, 0.7));
        }

        .contact-toast-title {
          font-size: 0.75rem;
          letter-spacing: 0.42em;
          text-transform: uppercase;
          color: rgba(148, 163, 184, 0.9);
        }

        .contact-toast--error .contact-toast-title {
          color: rgba(248, 180, 180, 0.9);
        }

        .contact-toast-message {
          margin-top: 0.3rem;
          font-size: 0.95rem;
          color: rgba(226, 232, 240, 0.9);
        }

        .contact-toast--error .contact-toast-message {
          color: rgba(254, 226, 226, 0.9);
        }

        body.light-mode .contact-toast-title {
          color: rgba(71, 85, 105, 0.85);
        }

        body.light-mode .contact-toast--error .contact-toast-title {
          color: rgba(185, 28, 28, 0.82);
        }

        body.light-mode .contact-toast-message {
          color: rgba(15, 23, 42, 0.8);
        }

        body.light-mode .contact-toast--error .contact-toast-message {
          color: rgba(69, 10, 10, 0.75);
        }

        @keyframes toast-fade-in {
          from {
            opacity: 0;
            transform: translate(-50%, -58%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }

        @keyframes toast-fade-out {
          to {
            opacity: 0;
            transform: translate(-50%, -42%);
          }
        }

        .futuristic-heading {
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .futuristic-subheading {
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(226, 232, 240, 0.85);
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-16px);
          }
        }

        @keyframes orbit {
          0% {
            transform: rotate(0deg) translateX(0);
          }
          50% {
            transform: rotate(6deg) translateX(10px);
          }
          100% {
            transform: rotate(0deg) translateX(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.1);
          }
        }

        @media (max-width: 1024px) {
          .floating-panel-primary,
          .floating-panel-secondary {
            transform: rotateX(0deg) rotateY(0deg);
          }

          .project-card {
            transform: none !important;
          }

          .timeline-item,
          .timeline-item--education {
            grid-template-columns: 1fr;
            gap: 1.4rem;
          }

          .timeline-marker {
            flex-direction: row;
            justify-content: flex-start;
            align-items: center;
            gap: 1rem;
          }

          .timeline-line {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .nav-link {
            letter-spacing: 0.25em;
            padding: 0.55rem 1rem;
          }

          .btn-primary,
          .btn-ghost {
            width: 100%;
            justify-content: center;
          }

          .stat-pill {
            text-align: center;
          }

          .contact-form {
            padding: 1.8rem;
            grid-template-columns: 1fr;
          }

          .section-kicker {
            display: inline-flex;
            width: 100%;
            justify-content: center;
          }

          .timeline {
            gap: 2.5rem;
          }

          .company-logo,
          .education-icon {
            width: 60px;
            height: 60px;
          }

          .job-title {
            font-size: 1rem;
            letter-spacing: 0.18em;
          }

          .job-duration {
            letter-spacing: 0.28em;
          }

          .skills-grid {
            grid-template-columns: 1fr;
          }

          .project-meta {
            opacity: 1;
            transform: none;
          }

          .hero-name {
            letter-spacing: 0.18em;
          }

          .contact-quick-link {
            justify-content: center;
          }

          .objective-card {
            padding: 2.4rem 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default App;