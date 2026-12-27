import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Edit any skill or ring entry here — updates the Galaxy, Marquee, and Bento Grid
const SKILLS_CONFIG = {
  frontend: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'React'],
  backend: ['Node.js', 'Express.js', 'MongoDB' ],
  coreAndTraits: [
    'MERN Stack',
    'Innovative Thinking',
    'Idea Generation',
    'Hardworking',
    'Sincere',
    'Adaptable',
  ],
  orbitalRings: [
    {
      id: 'inner',
      diameter: 'w-[210px] h-[210px] sm:w-[230px] sm:h-[230px]',
      angleOffset: 0,
      duration: 24,
      direction: 1,
      skills: ['React', 'Node.js', 'MongoDB', 'Express'],
    },
    {
      id: 'middle',
      diameter: 'w-[320px] h-[320px] sm:w-[350px] sm:h-[350px]',
      angleOffset: 45,
      duration: 36,
      direction: -1,
      skills: ['JavaScript', 'Tailwind CSS', 'HTML', 'CSS'],
    },
    {
      id: 'outer',
      diameter: 'w-[430px] h-[430px] sm:w-[470px] sm:h-[470px]',
      angleOffset: 22,
      duration: 48,
      direction: 1,
      skills: ['MERN', 'APIs'],
    },
  ],
};

const MARQUEE_ITEMS = [
  'HTML',
  'CSS',
  'TAILWIND',
  'JAVASCRIPT',
  'REACT',
  'NODE.JS',
  'EXPRESS',
  'MONGODB',
  ];

// Edit academic milestones here — updates the Education timeline
const EDUCATION_DATA = [
  {
    period: '2026 — Present (3rd Year)',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'GyanGanga College Of Excellence, Jabalpur, Madhya Pradesh',
    score: '8.3 CGPA (1st Year) • 8.5 CGPA (2nd Year)',
    note: 'Focused on MERN stack web development, databases, and building practical projects.',
  },
  {
    period: '2024',
    degree: 'Class XII — CBSE (Commerce with Mathematics)',
    institution: 'SPVM, Ukhimath, Uttarakhand',
    score: '70% ',
    note: 'Completed senior secondary schooling with a strong analytical foundation in maths.',
  },
  {
    period: '2022',
    degree: 'Class X — CBSE',
    institution: 'SPVM, Ukhimath, Uttarakhand',
    score: '83%',
    note: 'Built early interest in technology and problem solving.',
  },
];

// Edit projects here — updates the Showcase Grid, Ambient Glow, and Case Study Modal
const PROJECTS_DATA = [
  {
    index: '01',
    title: 'AI Chatbot',
    subtitle: 'Conversational Web App',
    status: 'In Progress',
    accent: '#a78bfa',
    tech: ['React', 'JavaScript', 'Free AI API', 'Tailwind CSS'],
    summary:
      'A working AI chatbot integrated with a free API for real-time responses, currently built up to the payment gateway integration stage.',
    highlights: [
      'Real-time API-powered chat interface',
      'Clean dark conversational UI',
      'Payment gateway workflow in progress',
    ],
    liveUrl: 'https://chatbot-frontend-n3py.onrender.com',
    githubUrl: 'https://github.com/Astha74550/Chat-Bot',
  },
   {index: '02',
    title: 'Astha Portfolio',
    subtitle: 'Portal-Themed Personal Site',
    status: 'Completed',
    accent: '#818cf8',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Web Audio API'],
    summary:
      'This cinematic 2026-style portfolio featuring a scroll-triggered portal zoom, floating bubble hub, cosmic burst transitions, and 3D interactive cards.',
    highlights: [
      'Scroll-linked portal hub with particle bursts',
      '3D holographic ID card & orbital skills galaxy',
      'Modular data-driven React architecture',
    ],
    liveUrl: 'https://my-portfolio-beta-lime-q6w7d5teuw.vercel.app/',
    githubUrl: 'https://github.com/Astha74550/my-portfolio',
  },
  {
    index: '03',
    title: 'Car Race Game',
    subtitle: 'Interactive Browser Game',
    status: 'Live Prototype',
    accent: '#38bdf8',
    tech: ['HTML', 'CSS', 'JavaScript'],
    summary:
      'A fast-paced browser racing game built with smooth CSS animations and JavaScript game logic for instant playability.',
    highlights: [
      'Responsive keyboard controls',
      'Smooth lane & obstacle animation logic',
      'Lightweight zero-dependency build',
    ],
    liveUrl: 'https://astha74550.github.io/Car-race-game/',
    githubUrl: 'https://github.com/Astha74550/Car-race-game',
  },
  
  {
    index: '04',
    title: 'FADEL clothing',
    subtitle: 'Static Clothing Brand Showcase',
    status: 'Completed',
    accent: '#f472b6',
    tech: ['HTML5', 'CSS3'],
    summary:
      'A clean, minimal static landing page for a clothing brand featuring a model showcase, balanced typography, and straightforward visual layout.',
    highlights: [
      'Simple, distraction-free fashion editorial layout',
      'Model showcase with clean image framing and spacing',
      'Lightweight pure HTML & CSS with zero framework overhead',
    ],
    liveUrl: 'https://astha74550.github.io/FADEL-Clothing/',
    githubUrl: 'https://github.com/Astha74550/FADEL-Clothing',
},
];

// Edit contact details & social links here — updates the Contact Signal Portal
const CONTACT_CONFIG = {
  email: 'rawatastha443@gmail.com',
  location: 'Jabalpur, Madhya Pradesh, India',
  availability: 'Open for Internships & MERN Roles',
  resumeUrl: '/Astha_Rawat_Resume.pdf', // Drop your PDF into public/resume.pdf
  socials: [
    {
      label: 'LinkedIn',
      handle: 'in/astharawat',
      url: 'https://www.linkedin.com/in/astharawat',
      accent: '#6366f1',
    },
    {
      label: 'GitHub',
      handle: 'Astha74550',
      url: 'https://github.com/Astha74550',
      accent: '#a78bfa',
    },
    {
      label: 'Email Direct',
      handle: 'Send a Mail ↗',
      url: 'mailto:rawatastha443@gmail.com',
      accent: '#38bdf8',
    },
  ],
};

const SECTION_META = {
  about: { eyebrow: 'About', title: 'Who I Am' },
  skills: { eyebrow: 'Tech Stack', title: 'MERN & Beyond' },
  education: { eyebrow: 'Academic Journey', title: 'Education' },
  projects: { eyebrow: 'Selected Work', title: "Things I've Built" },
  contact: { eyebrow: 'Get In Touch', title: "Let's Connect" },
};

const ABOUT_CHAPTERS = [
  {
    code: '01 // ORIGIN',
    title: 'Where it started',
    body: 'My journey began with curiosity about how everyday websites actually work. Learning HTML, CSS, and JavaScript opened up a space where logic and creativity come together naturally.',
  },
  {
    code: '02 // FULL-STACK PATH',
    title: 'Growing with the MERN stack',
    body: 'During my BCA, I focused on strengthening my core fundamentals across React, Node.js, Express and MongoDB, — learning how clean UIs connect to dependable backends.',
  },
  {
    code: '03 // REAL PROJECTS',
    title: 'Turning ideas into working apps',
    body: 'From building a multi-role Job Portal during my internship to experimenting with an AI chatbot and a browser racing game, I learn best by shipping practical projects step by step.',
  },
  {
    code: '04 // WHAT\'S NEXT',
    title: 'Continuous learning & real impact',
    body: 'As a 3rd-year BCA student, I\'m eager to deepen my MERN stack skills, contribute to meaningful teams through internships, and keep improving with every line of code I write.',
  },
];

const ABOUT_STATS = [
  { label: 'Focus', value: 'MERN & Web UI' },
  { label: 'Stack', value: 'React • Node • DB' },
];

function AboutContent({ onClose }) {
  const aboutRef = useRef(null);
  const tiltRef = useRef(null);
  const flipRef = useRef(null);
  const shimmerRef = useRef(null);
  const glareRef = useRef(null);
  const backGlareRef = useRef(null);
  const quickRotateX = useRef(null);
  const quickRotateY = useRef(null);

  const [imgError, setImgError] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  useGSAP(
    () => {
      // Smooth quickTo setters for silky 60fps mouse-tilt tracking
      if (tiltRef.current) {
        quickRotateX.current = gsap.quickTo(tiltRef.current, 'rotateX', {
          duration: 0.45,
          ease: 'power3.out',
        });
        quickRotateY.current = gsap.quickTo(tiltRef.current, 'rotateY', {
          duration: 0.45,
          ease: 'power3.out',
        });
      }

      // Subtle continuous indigo shimmer border rotation
      if (shimmerRef.current) {
        gsap.to(shimmerRef.current, {
          rotation: 360,
          duration: 9,
          repeat: -1,
          ease: 'none',
        });
      }

      // Chapter rail stagger entrance (y: 30 -> 0, opacity: 0 -> 1, ease: expo.out)
      gsap.fromTo(
        '.about-chapter',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          delay: 0.18,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );
    },
    { scope: aboutRef }
  );

  // Smooth 3D flip animation on its own wrapper so tilt never collides with flip
  useGSAP(
    () => {
      if (!flipRef.current) return;
      gsap.to(flipRef.current, {
        rotateY: isFlipped ? 180 : 0,
        duration: 0.85,
        ease: 'expo.out',
      });
    },
    { scope: aboutRef, dependencies: [isFlipped] }
  );

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * 18;
    const rotX = (0.5 - py) * 18;

    quickRotateX.current?.(rotX);
    quickRotateY.current?.(rotY);

    const glareBg = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(129, 140, 248, 0.28) 0%, rgba(255, 255, 255, 0.08) 22%, transparent 58%)`;
    const mirroredGlareBg = `radial-gradient(circle at ${((1 - px) * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(129, 140, 248, 0.3) 0%, rgba(255, 255, 255, 0.08) 22%, transparent 58%)`;

    if (glareRef.current) {
      glareRef.current.style.background = glareBg;
      glareRef.current.style.opacity = '1';
    }
    if (backGlareRef.current) {
      backGlareRef.current.style.background = mirroredGlareBg;
      backGlareRef.current.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    quickRotateX.current?.(0);
    quickRotateY.current?.(0);
    if (glareRef.current) glareRef.current.style.opacity = '0';
    if (backGlareRef.current) backGlareRef.current.style.opacity = '0';
  };

  const handleToggleFlip = (e) => {
    e?.stopPropagation();
    setIsFlipped((prev) => !prev);
  };

  return (
    <div
      ref={aboutRef}
      className="mx-auto w-full max-w-6xl px-6 sm:px-8 py-6 lg:py-0 lg:h-screen lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-stretch"
    >
      {/* Subtle dark indigo scrollbar styles scoped to the desktop story rail */}
      <style>{`
        .about-rail-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(99, 102, 241, 0.45) #050505;
        }
        .about-rail-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .about-rail-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .about-rail-scroll::-webkit-scrollbar-thumb {
          background-color: rgba(99, 102, 241, 0.35);
          border-radius: 9999px;
        }
        .about-rail-scroll::-webkit-scrollbar-thumb:hover {
          background-color: rgba(129, 140, 248, 0.65);
        }
      `}</style>

      {/* Left Column: Static header + entire 3D Holographic ID Pass fitted cleanly in viewport */}
      <div className="lg:col-span-5 lg:h-full lg:flex lg:flex-col lg:justify-center lg:py-6">
        {/* Compact header inside left column (no empty gap beside Who I Am) */}
        <div className="overlay-item flex flex-col items-start mb-5 lg:mb-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/75 px-4 py-2 text-xs font-medium text-zinc-200 backdrop-blur-md shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-indigo-400/60 hover:bg-zinc-900 hover:text-white cursor-pointer"
          >
            <span>←</span>
            <span>Back to Hub</span>
          </button>

          <p className="mt-4 text-[11px] font-medium tracking-[0.26em] uppercase text-indigo-400">
            About
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Who I Am
          </h1>
          <div className="mt-2.5 h-px w-16 bg-gradient-to-r from-indigo-400/70 to-transparent" />
        </div>

        {/* Interactive 3D Holographic ID Pass */}
        <div className="overlay-item flex justify-center lg:justify-start">
          <div
            className="w-full max-w-[350px]"
            style={{ perspective: '1200px' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleToggleFlip}
          >
            {/* Outer tilt wrapper (driven by mousemove quickTo) */}
            <div
              ref={tiltRef}
              className="relative w-full will-change-transform cursor-pointer select-none"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Inner flip wrapper (driven by click flip 0 <-> 180) */}
              <div
                ref={flipRef}
                className="relative w-full h-[440px] lg:h-[min(450px,calc(100vh-225px))] lg:min-h-[385px] will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* FRONT FACE */}
                <div
                  className={`absolute inset-0 rounded-3xl p-[1px] overflow-hidden shadow-[0_0_65px_rgba(99,102,241,0.28)] ${
                    isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
                  }`}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  {/* Animated subtle indigo shimmer border */}
                  <div
                    ref={shimmerRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-[50%]"
                    style={{
                      background:
                        'conic-gradient(from 0deg, rgba(255,255,255,0.12) 0deg, rgba(99,102,241,0.85) 65deg, rgba(167,139,250,0.45) 120deg, rgba(255,255,255,0.08) 190deg, rgba(56,189,248,0.45) 260deg, rgba(99,102,241,0.8) 320deg, rgba(255,255,255,0.12) 360deg)',
                    }}
                  />

                  {/* Front card surface */}
                  <div className="relative h-full w-full rounded-[23px] bg-zinc-950/90 backdrop-blur-xl border border-white/15 p-4 sm:p-5 flex flex-col overflow-hidden">
                    {/* Cursor-tracking holographic glare */}
                    <div
                      ref={glareRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 rounded-[23px] opacity-0 transition-opacity duration-300"
                    />

                    {/* Top pass header */}
                    <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-zinc-400">
                      <span className="font-mono text-indigo-300">ID // 001</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-indigo-300">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-400" />
                        </span>
                        Open to Collaborate
                      </span>
                    </div>

                    {/* Glowing profile photo sized to keep entire card comfortably in view */}
                    <div className="relative z-10 mt-3.5 flex-1 min-h-0 max-h-[42vh] w-full rounded-2xl border border-white/15 bg-gradient-to-br from-zinc-900 via-[#0c0c18] to-indigo-950/60 overflow-hidden shadow-[0_0_36px_rgba(99,102,241,0.2)]">
                      {!imgError ? (
                        <img
                          src="/profile.jpg"
                          alt="Astha portrait"
                          onError={() => setImgError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center"
                          style={{
                            background:
                              'radial-gradient(circle at 50% 35%, rgba(99,102,241,0.34), rgba(17,17,24,0.92) 62%, #050505 100%)',
                          }}
                        >
                          <div className="h-16 w-16 rounded-full border border-indigo-400/35 bg-indigo-500/15 flex items-center justify-center text-indigo-200 font-display text-2xl font-bold shadow-[0_0_30px_rgba(99,102,241,0.35)]">
                            A
                          </div>
                          <p className="text-[10px] tracking-[0.22em] uppercase text-zinc-400">
                            Add /profile.jpg
                          </p>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                      />
                    </div>

                    {/* Identity & role */}
                    <div className="relative z-10 mt-3.5 flex flex-col items-start">
                      <h2 className="font-display text-2xl font-bold tracking-tight text-white leading-none">
                        Astha
                      </h2>
                      <span className="mt-2 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                        MERN Stack Developer • BCA
                      </span>
                    </div>

                    {/* Bottom flip CTA */}
                    <div className="relative z-10 mt-3.5 pt-3 flex items-center justify-between border-t border-white/10">
                      <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-zinc-500">
                        Tap pass to flip
                      </span>
                      <button
                        type="button"
                        onClick={handleToggleFlip}
                        className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-200 transition-colors duration-300 hover:border-indigo-400/70 hover:bg-indigo-500/25 hover:text-white cursor-pointer"
                      >
                        Flip for Story →
                      </button>
                    </div>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  className={`absolute inset-0 rounded-3xl border border-indigo-400/35 bg-gradient-to-br from-indigo-950/90 via-zinc-900/95 to-[#080814] backdrop-blur-xl p-6 shadow-[0_0_75px_rgba(99,102,241,0.32)] flex flex-col overflow-hidden ${
                    isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                  style={{
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  {/* Cursor-tracking holographic glare (mirrored for back face) */}
                  <div
                    ref={backGlareRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 rounded-3xl opacity-0 transition-opacity duration-300"
                  />

                  {/* Top ambient radial sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 80% 10%, rgba(99,102,241,0.3), transparent 55%)',
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-indigo-300/90">
                    <span>Manifesto</span>
                    <span className="font-mono text-zinc-400">BACK // 001</span>
                  </div>

                  <h3 className="relative z-10 mt-4 font-display text-xl sm:text-2xl font-bold leading-tight text-white">
                    Building clean apps that turn{' '}
                    <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-sky-300 bg-clip-text text-transparent">
                      ideas into reality
                    </span>
                    .
                  </h3>

                  <p className="relative z-10 mt-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    I&apos;m a 3rd-year BCA student (Jabalpur / Ukhimath) who
                    enjoys building functional MERN stack web apps, exploring
                    modern web technologies, and turning practical ideas into
                    real, working projects.
                  </p>

                  {/* 2 clean highlight stats centered without clipping */}
                  <div className="relative z-10 my-auto pt-4 grid grid-cols-1 gap-2.5">
                    {ABOUT_STATS.map((stat) => (
                      <div
                        key={stat.label}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 backdrop-blur-md"
                      >
                        <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-indigo-300">
                          {stat.label}
                        </span>
                        <span className="font-display text-xs sm:text-sm font-semibold text-white">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Flip back button */}
                  <div className="relative z-10 mt-4 pt-3 flex items-center justify-between border-t border-white/10">
                    <button
                      type="button"
                      onClick={handleToggleFlip}
                      className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3.5 py-1 text-xs font-medium text-indigo-200 transition-colors duration-300 hover:border-indigo-400/70 hover:bg-indigo-500/25 hover:text-white cursor-pointer"
                    >
                      ← Front Pass
                    </button>
                    <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-zinc-500">
                      Astha
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Independently scrollable Story Rail on desktop */}
      <div className="about-rail-scroll lg:col-span-7 lg:h-full lg:overflow-y-auto lg:pr-4 lg:py-12 pb-12">
        <div className="overlay-item mb-8">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-indigo-400">
            Story Rail
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Four chapters behind the pixels.
          </h2>
        </div>

        <div className="relative pl-7 sm:pl-10">
          {/* Sleek glowing indigo laser-line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2 sm:left-3 w-px bg-gradient-to-b from-indigo-400 via-indigo-500/50 to-indigo-400/10 shadow-[0_0_14px_rgba(99,102,241,0.75)]"
          />

          <div className="flex flex-col gap-6">
            {ABOUT_CHAPTERS.map((chapter) => (
              <div key={chapter.code} className="about-chapter group relative">
                {/* Left indicator dot that lights up on hover */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[33px] top-8 h-3 w-3 rounded-full border border-indigo-400/50 bg-[#050505] transition-all duration-300 group-hover:scale-125 group-hover:border-indigo-300 group-hover:bg-indigo-400 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.95)]"
                />

                {/* Inner card handles magnetic right-shift hover independently from GSAP entrance */}
                <article className="rounded-2xl border border-white/10 bg-zinc-900/45 backdrop-blur-md p-6 sm:p-8 transition-all duration-300 group-hover:translate-x-2 group-hover:border-indigo-400/50 group-hover:bg-zinc-900/75 group-hover:shadow-[0_0_45px_rgba(99,102,241,0.18)]">
                  <span className="inline-block font-mono text-[11px] font-medium tracking-[0.22em] uppercase text-indigo-400">
                    {chapter.code}
                  </span>
                  <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold text-white transition-colors duration-300 group-hover:text-indigo-200">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {chapter.body}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SpotlightBentoCard({ title, level, description, skills, className }) {
  const cardRef = useRef(null);
  const borderGlowRef = useRef(null);
  const surfaceGlowRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (borderGlowRef.current) {
      borderGlowRef.current.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(129, 140, 248, 0.9), rgba(99, 102, 241, 0.3) 38%, transparent 72%)`;
      borderGlowRef.current.style.opacity = '1';
    }
    if (surfaceGlowRef.current) {
      surfaceGlowRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, rgba(99, 102, 241, 0.16), transparent 68%)`;
      surfaceGlowRef.current.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    if (borderGlowRef.current) borderGlowRef.current.style.opacity = '0';
    if (surfaceGlowRef.current) surfaceGlowRef.current.style.opacity = '0';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`overlay-item relative rounded-3xl p-[1px] bg-white/10 overflow-hidden transition-transform duration-300 ${className}`}
    >
      {/* Cursor-tracking border spotlight */}
      <div
        ref={borderGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300"
      />

      {/* Inner card surface */}
      <div className="relative h-full w-full rounded-[23px] bg-zinc-950/92 backdrop-blur-xl p-6 sm:p-7 overflow-hidden flex flex-col">
        {/* Cursor-tracking surface spotlight */}
        <div
          ref={surfaceGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[23px] opacity-0 transition-opacity duration-300"
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
            {title}
          </h3>
          <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-indigo-300">
            {level}
          </span>
        </div>

        <p className="relative z-10 mt-2.5 text-sm text-zinc-400 leading-relaxed max-w-xl">
          {description}
        </p>

        <div className="relative z-10 mt-5 flex flex-wrap gap-2.5">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-xs sm:text-[13px] font-medium text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/60 hover:bg-indigo-500/15 hover:text-white hover:shadow-[0_0_22px_rgba(99,102,241,0.32)] cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillsContent({ onClose }) {
  const skillsRef = useRef(null);
  const ringRefs = useRef([]);
  const ringTweensRef = useRef([]);
  const marqueeLeftRef = useRef(null);
  const marqueeRightRef = useRef(null);
  const marqueeTweensRef = useRef([]);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  useGSAP(
    () => {
      // 1. Orbital Tech Galaxy infinite rotations + upright counter-rotations
      ringTweensRef.current = SKILLS_CONFIG.orbitalRings.map((ring, idx) => {
        const ringEl = ringRefs.current[idx];
        const pillEls = gsap.utils.toArray(`.orbit-upright-${ring.id}`);
        if (!ringEl) return [];

        const ringTween = gsap.to(ringEl, {
          rotation: ring.direction * 360,
          duration: ring.duration,
          repeat: -1,
          ease: 'none',
        });

        const pillTweens = pillEls.map((el) =>
          gsap.to(el, {
            rotation: -ring.direction * 360,
            duration: ring.duration,
            repeat: -1,
            ease: 'none',
          })
        );

        return [ringTween, ...pillTweens];
      });

      // 2. Kinetic Dual Marquee opposite-direction infinite scroll
      const leftTween = marqueeLeftRef.current
        ? gsap.fromTo(
            marqueeLeftRef.current,
            { xPercent: 0 },
            { xPercent: -50, duration: 28, repeat: -1, ease: 'none' }
          )
        : null;

      const rightTween = marqueeRightRef.current
        ? gsap.fromTo(
            marqueeRightRef.current,
            { xPercent: -50 },
            { xPercent: 0, duration: 32, repeat: -1, ease: 'none' }
          )
        : null;

      marqueeTweensRef.current = [leftTween, rightTween].filter(Boolean);
    },
    { scope: skillsRef }
  );

  const handleRingPause = (ringIndex, skillName) => {
    setHoveredSkill(skillName);
    ringTweensRef.current[ringIndex]?.forEach((tw) => tw.pause());
  };

  const handleRingResume = (ringIndex) => {
    setHoveredSkill(null);
    ringTweensRef.current[ringIndex]?.forEach((tw) => tw.resume());
  };

  const handleMarqueePause = () => {
    marqueeTweensRef.current.forEach((tw) => tw.pause());
  };

  const handleMarqueeResume = () => {
    marqueeTweensRef.current.forEach((tw) => tw.resume());
  };

  const bentoCards = [
    {
      title: 'Frontend',
      level: 'Basic – Moderate',
      description:
        'Building clean, responsive interfaces with semantic structure, utility-first styling, and component-driven UI.',
      skills: SKILLS_CONFIG.frontend,
      className: 'md:col-span-6',
    },
    {
      title: 'Backend & Database',
      level: 'Basic – Moderate',
      description:
        'Hands-on foundation in server-side routing, RESTful thinking, and both NoSQL and relational data models.',
      skills: SKILLS_CONFIG.backend,
      className: 'md:col-span-6',
    },
    {
      title: 'Strengths & Mindset',
      level: 'Core Traits',
      description:
        'Curious, consistent, and eager to learn — combining full-stack fundamentals with thoughtful problem solving and teamwork.',
      skills: SKILLS_CONFIG.coreAndTraits,
      className: 'md:col-span-12',
    },
  ];

  const marqueeStrip = `${MARQUEE_ITEMS.join(' • ')} • `;

  return (
    <div ref={skillsRef} className="mx-auto w-full max-w-6xl px-6 sm:px-8 pt-8 pb-20">
      {/* Subtle Back to Hub button aligned neatly at top-left */}
      <div className="overlay-item mb-8">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/75 px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-indigo-400/60 hover:bg-zinc-900 hover:text-white cursor-pointer"
        >
          <span>←</span>
          <span>Back to Hub</span>
        </button>
      </div>

      {/* SECTION 1: Header + Interactive Orbital Tech Galaxy */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <div className="overlay-item lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-indigo-400">
            Tech Stack
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-white">
            MERN &amp;{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-300 bg-clip-text text-transparent">
              Beyond
            </span>
          </h1>
          <div className="mt-5 h-px w-20 bg-gradient-to-r from-indigo-400/70 to-transparent" />
          <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md">
            A clear, honest snapshot of the web stack I build with and the core
            strengths I bring to every project.
          </p>
        </div>

        {/* Orbital Tech Galaxy */}
        <div className="overlay-item lg:col-span-7 flex items-center justify-center">
          <div className="relative h-[380px] w-full sm:h-[490px] md:h-[560px] flex items-center justify-center overflow-visible">
            {/* Soft indigo nebula glow behind the galaxy */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full blur-3xl opacity-50"
              style={{
                background:
                  'radial-gradient(circle, rgba(99,102,241,0.34) 0%, rgba(139,92,246,0.12) 45%, transparent 72%)',
              }}
            />

            {/* Responsive scaled stage so all 3 concentric rings fit cleanly on mobile */}
            <div className="relative flex items-center justify-center scale-[0.68] sm:scale-[0.86] md:scale-100 w-[500px] h-[500px] shrink-0">
              {/* Glowing core pill */}
              <div className="relative z-20 rounded-full border border-indigo-400/50 bg-indigo-950/80 px-5 py-2.5 backdrop-blur-xl shadow-[0_0_50px_rgba(99,102,241,0.55),inset_0_0_24px_rgba(129,140,248,0.28)]">
                <span className="font-display text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-white whitespace-nowrap">
                  MERN STACK
                </span>
              </div>

              {/* 3 Concentric Rotating Rings */}
              {SKILLS_CONFIG.orbitalRings.map((ring, ringIdx) => (
                <div
                  key={ring.id}
                  ref={(el) => {
                    ringRefs.current[ringIdx] = el;
                  }}
                  className={`absolute ${ring.diameter} rounded-full border border-white/10 pointer-events-none will-change-transform`}
                >
                  {ring.skills.map((skill, skillIdx) => {
                    const angleDeg =
                      ring.angleOffset + (360 / ring.skills.length) * skillIdx;
                    const angleRad = ((angleDeg - 90) * Math.PI) / 180;
                    const left = `${50 + Math.cos(angleRad) * 50}%`;
                    const top = `${50 + Math.sin(angleRad) * 50}%`;

                    return (
                      <div
                        key={skill}
                        className="absolute"
                        style={{
                          left,
                          top,
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        {/* Counter-rotating wrapper keeps text upright at all times */}
                        <div
                          className={`orbit-upright-${ring.id} will-change-transform`}
                        >
                          <button
                            type="button"
                            onMouseEnter={() => handleRingPause(ringIdx, skill)}
                            onMouseLeave={() => handleRingResume(ringIdx)}
                            onFocus={() => handleRingPause(ringIdx, skill)}
                            onBlur={() => handleRingResume(ringIdx)}
                            className="pointer-events-auto rounded-full border border-white/15 bg-zinc-950/90 px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md shadow-[0_6px_22px_rgba(0,0,0,0.55)] whitespace-nowrap transition-all duration-300 hover:scale-110 hover:border-indigo-400/80 hover:bg-indigo-500/25 hover:text-white hover:shadow-[0_0_28px_rgba(99,102,241,0.65)] cursor-pointer"
                          >
                            {skill}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Kinetic Dual Opposite-Direction Marquee */}
      <section
        aria-label="Technology ticker"
        onMouseEnter={handleMarqueePause}
        onMouseLeave={handleMarqueeResume}
        className="overlay-item relative my-14 sm:my-20 py-7 border-y border-white/10 overflow-hidden select-none"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)',
        }}
      >
        {/* Row 1: Leftward */}
        <div className="overflow-hidden whitespace-nowrap">
          <div
            ref={marqueeLeftRef}
            className="inline-flex will-change-transform"
          >
            <span className="font-display text-3xl sm:text-5xl font-bold tracking-[0.06em] uppercase text-white/[0.13] pr-6">
              {marqueeStrip}
            </span>
            <span
              aria-hidden="true"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[0.06em] uppercase text-white/[0.13] pr-6"
            >
              {marqueeStrip}
            </span>
          </div>
        </div>

        {/* Row 2: Rightward */}
        <div className="mt-3 overflow-hidden whitespace-nowrap">
          <div
            ref={marqueeRightRef}
            className="inline-flex will-change-transform"
          >
            <span className="font-display text-3xl sm:text-5xl font-bold tracking-[0.06em] uppercase text-indigo-400/[0.22] pr-6">
              {marqueeStrip}
            </span>
            <span
              aria-hidden="true"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[0.06em] uppercase text-indigo-400/[0.22] pr-6"
            >
              {marqueeStrip}
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 3: Magnetic Spotlight Bento Grid */}
      <section aria-label="Skill categories">
        <div className="overlay-item mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-indigo-400">
              Breakdown
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Core Capabilities
            </h2>
          </div>
          <p className="text-xs text-zinc-500">
            Move cursor across cards to illuminate the spotlight
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {bentoCards.map((card) => (
            <SpotlightBentoCard key={card.title} {...card} />
          ))}
        </div>
      </section>
    </div>
  );
}

function EducationContent({ onClose }) {
  const eduRef = useRef(null);
  const lineRef = useRef(null);

  useGSAP(
    () => {
      // Smoothly draw the vertical glowing laser-line downward
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top' },
          {
            scaleY: 1,
            transformOrigin: 'top',
            duration: 0.9,
            delay: 0.15,
            ease: 'power3.out',
          }
        );
      }

      // Stagger milestone cards gliding in from the right
      gsap.fromTo(
        '.edu-card-reveal',
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
          delay: 0.22,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );

      // Pop milestone dots in along the laser-line
      gsap.fromTo(
        '.edu-dot',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.45,
          stagger: 0.14,
          delay: 0.24,
          ease: 'back.out(1.7)',
          clearProps: 'transform',
        }
      );
    },
    { scope: eduRef }
  );

  return (
    <div
      ref={eduRef}
      className="mx-auto w-full max-w-6xl px-6 sm:px-8 pt-8 pb-20"
    >
      {/* Top-left Back to Hub button */}
      <div className="overlay-item mb-8">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/75 px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-indigo-400/60 hover:bg-zinc-900 hover:text-white cursor-pointer"
        >
          <span>←</span>
          <span>Back to Hub</span>
        </button>
      </div>

      {/* Compact centered header */}
      <header className="overlay-item max-w-3xl mx-auto mb-12 sm:mb-14 text-left">
        <p className="text-xs font-medium tracking-[0.26em] uppercase text-indigo-400">
          Academic Journey
        </p>
        <h1 className="mt-2.5 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Education
        </h1>
        <div className="mt-4 h-px w-20 bg-gradient-to-r from-indigo-400/70 to-transparent" />
      </header>

      {/* Centered glowing vertical timeline */}
      <div className="relative max-w-3xl mx-auto pl-9 sm:pl-12">
        {/* Animated indigo laser-line */}
        <div
          ref={lineRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2.5 sm:left-4 w-[2px] rounded-full bg-gradient-to-b from-indigo-500 via-violet-500/60 to-transparent shadow-[0_0_16px_rgba(99,102,241,0.75)] will-change-transform"
        />

        <div className="flex flex-col gap-7 sm:gap-8">
          {EDUCATION_DATA.map((item, idx) => (
            <div key={item.degree} className="group relative">
              {/* Glowing milestone dot */}
              <span
                aria-hidden="true"
                className={`edu-dot absolute -left-[32px] sm:-left-[38px] top-8 h-3.5 w-3.5 rounded-full border-2 border-indigo-300/80 bg-indigo-500 ring-4 ring-indigo-500/20 shadow-[0_0_16px_rgba(99,102,241,0.85)] transition-all duration-300 group-hover:scale-125 group-hover:bg-indigo-300 group-hover:ring-indigo-400/35 group-hover:shadow-[0_0_26px_rgba(129,140,248,1)] ${
                  idx === 0 ? 'animate-pulse' : ''
                }`}
              />

              {/* Outer GSAP reveal wrapper keeps hover translate-x independent */}
              <div className="edu-card-reveal will-change-transform">
                <article className="rounded-3xl bg-zinc-900/50 border border-white/10 backdrop-blur-xl p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition-all duration-300 group-hover:translate-x-2 group-hover:border-indigo-400/50 group-hover:bg-zinc-900/75 group-hover:shadow-[0_0_45px_rgba(99,102,241,0.2)]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-zinc-400">
                      {item.period}
                    </span>

                    {/* Glowing indigo score pill badge */}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3.5 py-1 text-[11px] font-medium text-indigo-200 shadow-[0_0_20px_rgba(99,102,241,0.25)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.95)]" />
                      {item.score}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-white transition-colors duration-300 group-hover:text-indigo-200">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-indigo-300/85">
                    {item.institution}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {item.note}
                  </p>
                </article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onHoverStart, onHoverEnd, onSelect }) {
  const cardRef = useRef(null);
  const borderGlowRef = useRef(null);
  const surfaceGlowRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHoverStart(project);
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        y: -6,
        scale: 1.015,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (borderGlowRef.current) {
      borderGlowRef.current.style.background = `radial-gradient(300px circle at ${x}px ${y}px, ${hexToRgba(project.accent, 0.92)}, ${hexToRgba(project.accent, 0.28)} 40%, transparent 72%)`;
      borderGlowRef.current.style.opacity = '1';
    }
    if (surfaceGlowRef.current) {
      surfaceGlowRef.current.style.background = `radial-gradient(380px circle at ${x}px ${y}px, ${hexToRgba(project.accent, 0.16)}, transparent 68%)`;
      surfaceGlowRef.current.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        y: 0,
        scale: 1,
        duration: 0.4,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
    if (borderGlowRef.current) borderGlowRef.current.style.opacity = '0';
    if (surfaceGlowRef.current) surfaceGlowRef.current.style.opacity = '0';
    onHoverEnd();
  };

  return (
    <div className="proj-card-reveal h-full will-change-transform">
      <div
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="h-full"
      >
        <div ref={cardRef} className="h-full will-change-transform">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="group relative flex h-full w-full flex-col rounded-3xl p-[1px] text-left overflow-hidden shadow-[0_14px_45px_rgba(0,0,0,0.45)] transition-all duration-300 hover:shadow-[0_22px_65px_rgba(0,0,0,0.58)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70"
            style={{
              backgroundColor: isHovered
                ? hexToRgba(project.accent, 0.45)
                : 'rgba(255, 255, 255, 0.1)',
            }}
          >
            {/* Cursor-tracking accent border spotlight */}
            <div
              ref={borderGlowRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300"
            />

            {/* Card surface */}
            <div className="relative flex h-full w-full flex-col rounded-[23px] bg-zinc-950/90 backdrop-blur-xl p-6 sm:p-7 overflow-hidden">
              {/* Cursor-tracking accent surface glow */}
              <div
                ref={surfaceGlowRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[23px] opacity-0 transition-opacity duration-300"
              />

              {/* Subtle top-right resting accent tint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
                style={{ backgroundColor: project.accent }}
              />

              {/* Top row: Index + Status */}
              <div className="relative z-10 flex items-start justify-between gap-4">
                <span
                  className="font-display text-5xl sm:text-6xl font-bold leading-none select-none transition-colors duration-300"
                  style={{ color: hexToRgba(project.accent, 0.24) }}
                >
                  {project.index}
                </span>

                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase border"
                  style={{
                    borderColor: hexToRgba(project.accent, 0.35),
                    backgroundColor: hexToRgba(project.accent, 0.12),
                    color: project.accent,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: project.accent,
                      boxShadow: `0 0 10px ${project.accent}`,
                    }}
                  />
                  {project.status}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="relative z-10 mt-5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {project.title}
              </h3>
              <p
                className="relative z-10 mt-1 text-xs sm:text-sm font-medium tracking-wide"
                style={{ color: hexToRgba(project.accent, 0.9) }}
              >
                {project.subtitle}
              </p>

              {/* Short Summary */}
              <p className="relative z-10 mt-3.5 text-sm text-zinc-400 leading-relaxed flex-1">
                {project.summary}
              </p>

              {/* Tech Stack Pills */}
              <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300 transition-colors duration-300 group-hover:border-white/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom Case Study CTA */}
              <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs sm:text-sm font-medium text-zinc-200 transition-colors duration-300 group-hover:text-white">
                <span>View Case Study</span>
                <span
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"
                  style={{ color: project.accent }}
                >
                  →
                </span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose, registerCloseRef }) {
  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const closingRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const triggerClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        closingRef.current = false;
        onCloseRef.current?.();
      },
    });

    if (panelRef.current) {
      tl.to(panelRef.current, {
        scale: 0.92,
        y: 18,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
      });
    }
    if (backdropRef.current) {
      tl.to(
        backdropRef.current,
        {
          opacity: 0,
          duration: 0.25,
          ease: 'power2.in',
        },
        '<'
      );
    }
  }, []);

  // Expose close trigger so Escape closes the modal before the Projects overlay
  useEffect(() => {
    if (registerCloseRef) {
      registerCloseRef.current = triggerClose;
      return () => {
        registerCloseRef.current = null;
      };
    }
  }, [registerCloseRef, triggerClose]);

  useGSAP(
    () => {
      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: 'power2.out' }
        );
      }
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { scale: 0.9, y: 24, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'expo.out',
            clearProps: 'transform',
          }
        );
      }
    },
    { scope: backdropRef }
  );

  return createPortal(
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={triggerClose}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-2xl overflow-y-auto"
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-zinc-950/92 backdrop-blur-2xl p-6 sm:p-9 overflow-hidden my-auto"
        style={{
          boxShadow: `0 0 85px ${hexToRgba(project.accent, 0.26)}, 0 24px 60px rgba(0,0,0,0.65)`,
        }}
      >
        {/* Top ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-56 w-[480px] rounded-full blur-3xl opacity-35"
          style={{ backgroundColor: project.accent }}
        />

        {/* Header row */}
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="font-mono text-xs font-semibold tracking-[0.2em]"
              style={{ color: project.accent }}
            >
              PROJECT // {project.index}
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase border"
              style={{
                borderColor: hexToRgba(project.accent, 0.4),
                backgroundColor: hexToRgba(project.accent, 0.14),
                color: project.accent,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: project.accent,
                  boxShadow: `0 0 8px ${project.accent}`,
                }}
              />
              {project.status}
            </span>
          </div>

          <button
            type="button"
            onClick={triggerClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg leading-none text-zinc-300 transition-all duration-300 hover:border-white/35 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            ×
          </button>
        </div>

        {/* Title & Subtitle */}
        <h2 className="relative z-10 mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
          {project.title}
        </h2>
        <p
          className="relative z-10 mt-1.5 text-sm sm:text-base font-medium"
          style={{ color: hexToRgba(project.accent, 0.92) }}
        >
          {project.subtitle}
        </p>

        {/* Full Summary */}
        <p className="relative z-10 mt-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
          {project.summary}
        </p>

        {/* Glowing Bullet Highlights */}
        <div className="relative z-10 mt-7">
          <h3 className="text-[11px] font-medium tracking-[0.22em] uppercase text-zinc-400">
            Key Highlights
          </h3>
          <ul className="mt-3.5 flex flex-col gap-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-zinc-200 leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor: project.accent,
                    boxShadow: `0 0 12px ${project.accent}`,
                  }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Badges */}
        <div className="relative z-10 mt-7">
          <h3 className="text-[11px] font-medium tracking-[0.22em] uppercase text-zinc-400">
            Technologies
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
          <a
            href={project.liveUrl}
            target={project.liveUrl !== '#' ? '_blank' : undefined}
            rel={project.liveUrl !== '#' ? 'noreferrer' : undefined}
            className="inline-flex items-center justify-center gap-1.5 rounded-full px-6 py-2.5 text-xs sm:text-sm font-medium text-white transition-all duration-300 hover:brightness-110"
            style={{
              backgroundColor: project.accent,
              boxShadow: `0 0 28px ${hexToRgba(project.accent, 0.45)}`,
            }}
          >
            Live Demo ↗
          </a>
          <a
            href={project.githubUrl}
            target={project.githubUrl !== '#' ? '_blank' : undefined}
            rel={project.githubUrl !== '#' ? 'noreferrer' : undefined}
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 transition-all duration-300 hover:border-white/35 hover:bg-white/10 hover:text-white"
          >
            GitHub Code
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}

function ProjectsContent({ onClose, subModalCloseRef }) {
  const projectsRef = useRef(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const activeAccent = hoveredProject?.accent || '#6366f1';

  useGSAP(
    () => {
      gsap.fromTo(
        '.proj-card-reveal',
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          delay: 0.14,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );
    },
    { scope: projectsRef }
  );

  return (
    <div
      ref={projectsRef}
      className="relative mx-auto w-full max-w-6xl px-6 sm:px-8 pt-8 pb-20"
    >
      {/* Dynamic ambient cosmic glow orb — smoothly shifts color on card hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[65vw] w-[65vw] max-h-[680px] max-w-[680px] rounded-full blur-[140px] transition-all duration-700"
          style={{
            backgroundColor: activeAccent,
            opacity: hoveredProject ? 0.22 : 0.12,
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Top-left Back to Hub button */}
        <div className="overlay-item mb-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/75 px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-indigo-400/60 hover:bg-zinc-900 hover:text-white cursor-pointer"
          >
            <span>←</span>
            <span>Back to Hub</span>
          </button>
        </div>

        {/* Compact header */}
        <header className="overlay-item max-w-5xl mx-auto mb-10 sm:mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="text-xs font-medium tracking-[0.26em] uppercase transition-colors duration-700"
              style={{ color: activeAccent }}
            >
              Selected Work
            </p>
            <h1 className="mt-2.5 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Things I&apos;ve Built
            </h1>
            <div
              className="mt-4 h-px w-20 transition-all duration-700"
              style={{
                background: `linear-gradient(to right, ${hexToRgba(activeAccent, 0.85)}, transparent)`,
              }}
            />
          </div>

          <p className="text-xs text-zinc-400">
            Hover to shift ambience · Click any card for details
          </p>
        </header>

        {/* 3D Tilt Bento Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {PROJECTS_DATA.map((project) => (
            <ProjectCard
              key={project.index}
              project={project}
              onHoverStart={setHoveredProject}
              onHoverEnd={() => setHoveredProject(null)}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Expanding Case Study Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          registerCloseRef={subModalCloseRef}
        />
      )}
    </div>
  );
}

function MagneticSocialCard({ social }) {
  const cardRef = useRef(null);
  const borderGlowRef = useRef(null);
  const surfaceGlowRef = useRef(null);

  const isMail = social.url.startsWith('mailto:');

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (borderGlowRef.current) {
      borderGlowRef.current.style.background = `radial-gradient(240px circle at ${x}px ${y}px, ${hexToRgba(social.accent, 0.9)}, ${hexToRgba(social.accent, 0.25)} 42%, transparent 72%)`;
      borderGlowRef.current.style.opacity = '1';
    }
    if (surfaceGlowRef.current) {
      surfaceGlowRef.current.style.background = `radial-gradient(280px circle at ${x}px ${y}px, ${hexToRgba(social.accent, 0.14)}, transparent 68%)`;
      surfaceGlowRef.current.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    if (borderGlowRef.current) borderGlowRef.current.style.opacity = '0';
    if (surfaceGlowRef.current) surfaceGlowRef.current.style.opacity = '0';
  };

  return (
    <div className="contact-card-reveal flex-1 will-change-transform">
      <a
        ref={cardRef}
        href={social.url}
        target={isMail ? undefined : '_blank'}
        rel={isMail ? undefined : 'noreferrer'}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex h-full min-h-[112px] items-center justify-between rounded-3xl p-[1px] bg-white/10 overflow-hidden transition-all duration-300 hover:translate-x-1.5 hover:scale-[1.015] shadow-[0_12px_36px_rgba(0,0,0,0.4)]"
      >
        {/* Cursor-tracking accent spotlight border */}
        <div
          ref={borderGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300"
        />

        {/* Inner glass card surface */}
        <div className="relative flex h-full w-full items-center justify-between gap-4 rounded-[23px] bg-zinc-900/75 backdrop-blur-xl px-6 py-5 overflow-hidden">
          <div
            ref={surfaceGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[23px] opacity-0 transition-opacity duration-300"
          />

          <div className="relative z-10 min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: social.accent,
                  boxShadow: `0 0 10px ${social.accent}`,
                }}
              />
              <p
                className="text-[11px] font-medium tracking-[0.22em] uppercase"
                style={{ color: social.accent }}
              >
                {social.label}
              </p>
            </div>
            <p className="mt-2 font-display text-lg sm:text-xl font-bold text-white truncate transition-colors duration-300 group-hover:text-zinc-100">
              {social.handle}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-base text-zinc-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-white/30 group-hover:text-white"
          >
            ↗
          </span>
        </div>
      </a>
    </div>
  );
}

function ContactContent({ onClose }) {
  const contactRef = useRef(null);
  const primaryCardRef = useRef(null);
  const primaryBorderGlowRef = useRef(null);
  const primarySurfaceGlowRef = useRef(null);
  const copyTimerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useGSAP(
    () => {
      gsap.fromTo(
        '.contact-card-reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          delay: 0.14,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );
    },
    { scope: contactRef }
  );

  const handlePrimaryMouseMove = (e) => {
    const el = primaryCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (primaryBorderGlowRef.current) {
      primaryBorderGlowRef.current.style.background = `radial-gradient(340px circle at ${x}px ${y}px, rgba(129, 140, 248, 0.9), rgba(99, 102, 241, 0.3) 40%, transparent 72%)`;
      primaryBorderGlowRef.current.style.opacity = '1';
    }
    if (primarySurfaceGlowRef.current) {
      primarySurfaceGlowRef.current.style.background = `radial-gradient(420px circle at ${x}px ${y}px, rgba(99, 102, 241, 0.16), transparent 68%)`;
      primarySurfaceGlowRef.current.style.opacity = '1';
    }
  };

  const handlePrimaryMouseLeave = () => {
    if (primaryBorderGlowRef.current) primaryBorderGlowRef.current.style.opacity = '0';
    if (primarySurfaceGlowRef.current) primarySurfaceGlowRef.current.style.opacity = '0';
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_CONFIG.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore clipboard errors if blocked
      }
      textarea.remove();
    }

    setCopied(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div
      ref={contactRef}
      className="mx-auto w-full max-w-6xl px-6 sm:px-8 pt-8 pb-20"
    >
      {/* Top-left Back to Hub button */}
      <div className="overlay-item mb-8">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/75 px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-indigo-400/60 hover:bg-zinc-900 hover:text-white cursor-pointer"
        >
          <span>←</span>
          <span>Back to Hub</span>
        </button>
      </div>

      {/* Compact Header */}
      <header className="overlay-item max-w-5xl mx-auto mb-10 sm:mb-12">
        <p className="text-xs font-medium tracking-[0.26em] uppercase text-indigo-400">
          Get In Touch
        </p>
        <h1 className="mt-2.5 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Let&apos;s Connect
        </h1>
        <div className="mt-4 h-px w-20 bg-gradient-to-r from-indigo-400/70 to-transparent" />
      </header>

      {/* Signal Portal 2-Column Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-5xl mx-auto items-stretch">
        {/* Left Column: Primary Signal Card */}
        <div className="contact-card-reveal lg:col-span-7 will-change-transform">
          <div
            ref={primaryCardRef}
            onMouseMove={handlePrimaryMouseMove}
            onMouseLeave={handlePrimaryMouseLeave}
            className="relative h-full rounded-3xl p-[1px] bg-white/10 overflow-hidden shadow-[0_18px_55px_rgba(0,0,0,0.48)]"
          >
            {/* Cursor-tracking indigo border spotlight */}
            <div
              ref={primaryBorderGlowRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300"
            />

            {/* Primary glass surface */}
            <div className="relative h-full flex flex-col justify-between rounded-[23px] bg-zinc-900/50 backdrop-blur-xl p-7 sm:p-10 overflow-hidden">
              {/* Cursor-tracking indigo surface spotlight */}
              <div
                ref={primarySurfaceGlowRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[23px] opacity-0 transition-opacity duration-300"
              />

              {/* Subtle ambient top glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-24 h-60 w-60 rounded-full blur-3xl opacity-30"
                style={{ backgroundColor: '#6366f1' }}
              />

              <div className="relative z-10">
                {/* Pulsing green availability pill */}
                <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                  </span>
                  {CONTACT_CONFIG.availability}
                </div>

                {/* Bold display headline */}
                <h2 className="mt-7 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.1] text-white">
                  Let&apos;s build something{' '}
                  <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-300 bg-clip-text text-transparent">
                    unforgettable
                  </span>
                  .
                </h2>

                <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-lg">
                  I&apos;m actively open to MERN stack projects, internships,
                  and creative web collaborations. Whether you have a role, an
                  idea, or just want to connect — my inbox is always open.
                </p>

                <p className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-400">
                  <span aria-hidden="true">📍</span>
                  <span>{CONTACT_CONFIG.location}</span>
                </p>
              </div>

              {/* Interactive Action Row */}
              <div className="relative z-10 mt-8 pt-6 border-t border-white/10">
                <p className="mb-3 font-mono text-xs text-zinc-500">
                  {CONTACT_CONFIG.email}
                </p>
                <div className="flex flex-wrap items-center gap-3.5">
                  {/* 1-Click Copy Email Button */}
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-all duration-300 cursor-pointer ${
                      copied
                        ? 'border-indigo-400/80 bg-indigo-500/25 text-indigo-100 shadow-[0_0_32px_rgba(99,102,241,0.55)] animate-pulse'
                        : 'border-white/15 bg-white/5 text-zinc-200 hover:border-indigo-400/60 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {copied ? 'Copied! ✓' : 'Copy Email'}
                  </button>

                  {/* Glowing Resume Download Button */}
                  <button
  onClick={() => window.open('/resume.pdf', '_blank')}
  className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-500 px-6 py-3 text-sm font-medium text-white shadow-[0_0_24px_rgba(99,102,241,0.45)] transition-all duration-300 hover:bg-indigo-400 hover:shadow-[0_0_32px_rgba(99,102,241,0.65)]"
>
  Download Resume ↓
</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Stacked Magnetic Social Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {CONTACT_CONFIG.socials.map((social) => (
            <MagneticSocialCard key={social.label} social={social} />
          ))}
        </div>
      </div>
    </div>
  );
}

const SECTION_COMPONENTS = {
  about: AboutContent,
  skills: SkillsContent,
  education: EducationContent,
  projects: ProjectsContent,
  contact: ContactContent,
};

export default function SectionOverlay({ section, onClose }) {
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const isClosingRef = useRef(false);
  const subModalCloseRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const overlay = overlayRef.current;
    const content = contentRef.current;

    if (!overlay) {
      onCloseRef.current?.();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        isClosingRef.current = false;
        onCloseRef.current?.();
      },
    });

    if (content) {
      tl.to(content, {
        y: 18,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
      });
    }

    tl.to(
      overlay,
      {
        scale: 0.94,
        opacity: 0,
        duration: 0.35,
        ease: 'power3.in',
      },
      content ? '-=0.12' : 0
    );
  }, []);

  useGSAP(
    () => {
      if (!section || !overlayRef.current) return;
      isClosingRef.current = false;

      gsap.fromTo(
        overlayRef.current,
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        '.overlay-item',
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power3.out',
          delay: 0.12,
          clearProps: 'transform',
        }
      );
    },
    { scope: overlayRef, dependencies: [section] }
  );

  // Lock background scroll globally & support Escape key close
  useEffect(() => {
    if (!section) return;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (subModalCloseRef.current) {
          subModalCloseRef.current();
          return;
        }
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [section, handleClose]);

  if (!section) return null;

  const meta = SECTION_META[section];
  const SectionBody = SECTION_COMPONENTS[section];
  if (!meta || !SectionBody) return null;

  const isAbout = section === 'about';
  const isSkills = section === 'skills';

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
      className={`fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-2xl overflow-y-auto ${
        isAbout ? 'lg:overflow-hidden' : ''
      }`}
    >
      {/* Ambient indigo glow behind overlay content */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 h-[540px] w-[720px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(99,102,241,0.38) 0%, rgba(139,92,246,0.12) 45%, transparent 72%)',
          }}
        />
      </div>

      {isAbout ? (
        <div ref={contentRef} className="relative z-10 lg:h-full">
          <AboutContent onClose={handleClose} />
        </div>
      ) : isSkills ? (
        <div ref={contentRef} className="relative z-10">
          <SkillsContent onClose={handleClose} />
        </div>
      ) : section === 'education' ? (
        <div ref={contentRef} className="relative z-10">
          <EducationContent onClose={handleClose} />
        </div>
      ) : section === 'projects' ? (
        <div ref={contentRef} className="relative z-10">
          <ProjectsContent
            onClose={handleClose}
            subModalCloseRef={subModalCloseRef}
          />
        </div>
      ) : section === 'contact' ? (
        <div ref={contentRef} className="relative z-10">
          <ContactContent onClose={handleClose} />
        </div>
      ) : (
        <>
          {/* Floating top-left Back to Hub button */}
          <button
            type="button"
            onClick={handleClose}
            className="fixed top-6 left-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/75 px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-indigo-400/60 hover:bg-zinc-900 hover:text-white cursor-pointer"
          >
            <span>←</span>
            <span>Back to Hub</span>
          </button>

          {/* Scrollable section content */}
          <div
            ref={contentRef}
            className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8 pt-16 pb-10"
          >
            <header className="overlay-item mb-12 sm:mb-14">
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-indigo-400">
                {meta.eyebrow}
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
                {meta.title}
              </h1>
              <div className="mt-6 h-px w-24 bg-gradient-to-r from-indigo-400/70 to-transparent" />
            </header>

            <SectionBody />
          </div>
        </>
      )}
    </div>
  );
}
