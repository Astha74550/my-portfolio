import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { playPopSound } from '../utils/popSound';
import SectionOverlay from './SectionOverlay';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const BUBBLES = [
  {
    id: 'about',
    title: 'About',
    subtitle: 'Who I Am',
    href: '#about',
    size: 'w-32 h-32 md:w-52 md:h-52',
    position: 'md:absolute md:top-[6%] md:left-[10%]',
    floatY: -12,
    duration: 3.4,
    delay: 0,
    glow: 'from-indigo-500/20 via-zinc-900/60 to-zinc-950/80',
  },
  {
    id: 'skills',
    title: 'Skills',
    subtitle: 'Tech Stack',
    href: '#skills',
    size: 'w-28 h-28 md:w-44 md:h-44',
    position: 'md:absolute md:top-[10%] md:right-[12%]',
    floatY: 11,
    duration: 3.9,
    delay: 0.35,
    glow: 'from-violet-500/20 via-zinc-900/60 to-zinc-950/80',
  },
  {
    id: 'projects',
    title: 'Projects',
    subtitle: 'Selected Work',
    href: '#projects',
    size: 'w-36 h-36 md:w-56 md:h-56',
    position:
      'md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2',
    floatY: -10,
    duration: 4.3,
    delay: 0.2,
    glow: 'from-indigo-400/25 via-zinc-900/65 to-zinc-950/85',
  },
  {
    id: 'education',
    title: 'Education',
    subtitle: 'Journey',
    href: '#education',
    size: 'w-28 h-28 md:w-40 md:h-40',
    position: 'md:absolute md:bottom-[9%] md:left-[18%]',
    floatY: 12,
    duration: 3.6,
    delay: 0.55,
    glow: 'from-blue-500/18 via-zinc-900/60 to-zinc-950/80',
  },
  {
    id: 'contact',
    title: 'Contact',
    subtitle: "Let's Talk",
    href: '#contact',
    size: 'w-24 h-24 md:w-36 md:h-36',
    position: 'md:absolute md:bottom-[12%] md:right-[16%]',
    floatY: -11,
    duration: 3.1,
    delay: 0.75,
    glow: 'from-indigo-500/22 via-zinc-900/60 to-zinc-950/80',
  },
];

const PARTICLE_COLORS = ['#6366f1', '#a78bfa', '#818cf8', '#38bdf8', '#ffffff'];

export default function PortalHub() {
  const sectionRef = useRef(null);
  const portalRingRef = useRef(null);
  const portalTextRef = useRef(null);
  const hubRef = useRef(null);
  const ambientGlowRef = useRef(null);
  const bubbleRefs = useRef({});
  const burstTlRef = useRef(null);
  const openTimerRef = useRef(null);
  const burstContainersRef = useRef(new Set());
  const lastBurstIdRef = useRef(null);

  const [activeSection, setActiveSection] = useState(null);
  const [bursting, setBursting] = useState(false);

  useEffect(() => {
    const containers = burstContainersRef.current;
    return () => {
      burstTlRef.current?.kill();
      if (openTimerRef.current) {
        window.clearTimeout(openTimerRef.current);
      }
      containers.forEach((el) => el.remove());
      containers.clear();
    };
  }, []);

  useGSAP(
    () => {
      // Initial states set synchronously before paint
      gsap.set(hubRef.current, {
        scale: 0.7,
        opacity: 0,
        pointerEvents: 'none',
      });
      gsap.set(ambientGlowRef.current, { opacity: 0.25, scale: 0.8 });

      // Continuous organic floating motion on each bubble wrapper
      const floatEls = gsap.utils.toArray('.bubble-float');
      floatEls.forEach((el, index) => {
        const cfg = BUBBLES[index];
        gsap.fromTo(
          el,
          { y: -Math.abs(cfg.floatY) },
          {
            y: Math.abs(cfg.floatY),
            duration: cfg.duration,
            delay: cfg.delay,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      });

      // Scroll-linked pinned Portal Zoom -> Bubble Hub reveal
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (hubRef.current) {
              hubRef.current.style.pointerEvents =
                self.progress > 0.35 ? 'auto' : 'none';
            }
          },
        },
      });

      // Phase 1: Dramatic portal ring zoom-in and fade out
      tl.to(
        portalRingRef.current,
        {
          scale: 14,
          opacity: 0,
          ease: 'none',
          duration: 0.65,
        },
        0
      )
        .to(
          portalTextRef.current,
          {
            scale: 2.2,
            opacity: 0,
            ease: 'none',
            duration: 0.28,
          },
          0
        )
        // Ambient cosmic glow expands gently as we pass through the portal
        .to(
          ambientGlowRef.current,
          {
            opacity: 0.85,
            scale: 1.15,
            ease: 'none',
            duration: 0.6,
          },
          0.15
        )
        // Phase 2: Floating bubble hub scales & fades in
        .to(
          hubRef.current,
          {
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            duration: 0.9,
          },
          0.35
        )
        // Brief breathing room while pinned so visitors can interact with bubbles
        .to({}, { duration: 0.2 });
    },
    { scope: sectionRef }
  );

  const spawnCosmicBurst = (cx, cy, bubbleDiameter) => {
    const layer = document.createElement('div');
    layer.className = 'fixed inset-0 pointer-events-none z-[60] overflow-hidden';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    burstContainersRef.current.add(layer);

    const masterTl = gsap.timeline({
      onComplete: () => {
        layer.remove();
        burstContainersRef.current.delete(layer);
      },
    });

    // Two thin expanding cosmic shockwave rings (scale 1 -> 3.5, opacity -> 0 over 0.5s)
    const ringConfigs = [
      { size: Math.max(56, bubbleDiameter * 0.52), delay: 0, opacity: 0.9, borderClass: 'border-indigo-400/70' },
      { size: Math.max(46, bubbleDiameter * 0.42), delay: 0.08, opacity: 0.7, borderClass: 'border-indigo-400/70' },
    ];

    ringConfigs.forEach(({ size, delay, opacity, borderClass }) => {
      const ring = document.createElement('div');
      ring.className = `fixed rounded-full border ${borderClass}`;
      ring.style.left = `${cx}px`;
      ring.style.top = `${cy}px`;
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;
      ring.style.marginLeft = `${-size / 2}px`;
      ring.style.marginTop = `${-size / 2}px`;
      ring.style.boxShadow = '0 0 28px rgba(99, 102, 241, 0.55), inset 0 0 18px rgba(129, 140, 248, 0.35)';
      ring.style.willChange = 'transform, opacity';
      layer.appendChild(ring);

      masterTl.fromTo(
        ring,
        { scale: 1, opacity },
        {
          scale: 3.5,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        delay
      );
    });

    // Spawn 28–35 glowing cosmic sprinkle particles flying outward in 360°
    const count = 28 + Math.floor(Math.random() * 8);
    for (let i = 0; i < count; i++) {
      const size = 3 + Math.random() * 7;
      const color =
        PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];

      // Outer wrapper applies a subtle gravity drift curve
      const driftEl = document.createElement('div');
      driftEl.className = 'fixed pointer-events-none';
      driftEl.style.left = `${cx}px`;
      driftEl.style.top = `${cy}px`;
      driftEl.style.willChange = 'transform';

      const particle = document.createElement('div');
      particle.className = 'rounded-full';
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.marginLeft = `${-size / 2}px`;
      particle.style.marginTop = `${-size / 2}px`;
      particle.style.backgroundColor = color;
      particle.style.boxShadow = `0 0 ${Math.round(size * 2)}px ${color}, 0 0 ${Math.round(size * 3.5)}px ${color}80`;
      particle.style.willChange = 'transform, opacity';

      driftEl.appendChild(particle);
      layer.appendChild(driftEl);

      const angle = Math.random() * Math.PI * 2;
      const distance = 70 + Math.random() * 190;
      const targetX = Math.cos(angle) * distance;
      const targetY = Math.sin(angle) * distance;
      const gravityDrift = 28 + Math.random() * 58;
      const rotation = (Math.random() - 0.5) * 360;
      const duration = 1.0 + Math.random() * 0.45;

      masterTl.fromTo(
        particle,
        { x: 0, y: 0, scale: 1, opacity: 1, rotation: 0 },
        {
          x: targetX,
          y: targetY,
          scale: 0,
          opacity: 0,
          rotation,
          duration,
          ease: 'expo.out',
        },
        0
      );

      masterTl.to(
        driftEl,
        {
          y: gravityDrift,
          duration,
          ease: 'power2.in',
        },
        0
      );
    }
  };

  const handleBubbleClick = (e, bubble) => {
    e.preventDefault();
    if (bursting || activeSection) return;

    playPopSound();
    setBursting(true);
    lastBurstIdRef.current = bubble.id;

    const bubbleEl = bubbleRefs.current[bubble.id];
    const rect = (bubbleEl || e.currentTarget).getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    spawnCosmicBurst(cx, cy, Math.max(rect.width, rect.height));

    burstTlRef.current?.kill();

    if (bubbleEl) {
      const popTl = gsap.timeline();
      popTl
        .to(bubbleEl, {
          scale: 1.25,
          duration: 0.08,
          ease: 'power2.out',
        })
        .to(bubbleEl, {
          scale: 0,
          opacity: 0,
          duration: 0.24,
          ease: 'power2.in',
        });
      burstTlRef.current = popTl;
    }

    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current);
    }
    openTimerRef.current = window.setTimeout(() => {
      openTimerRef.current = null;
      setBursting(false);
      setActiveSection(bubble.id);
    }, 650);
  };

  const handleClose = useCallback(() => {
    setActiveSection(null);

    const id = lastBurstIdRef.current;
    const bubbleEl = id ? bubbleRefs.current[id] : null;
    if (bubbleEl) {
      gsap.fromTo(
        bubbleEl,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.55,
          ease: 'back.out(1.4)',
          clearProps: 'transform',
        }
      );
    }
  }, []);

  return (
    <>
      <section
        id="portal-hub"
        ref={sectionRef}
        aria-label="Portfolio Portal Hub"
        className="relative min-h-screen w-full overflow-hidden bg-[#050505] flex items-center justify-center"
      >
        {/* Subtle radial indigo cosmic glow behind portal & bubbles */}
        <div
          ref={ambientGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="h-[75vw] w-[75vw] max-h-[760px] max-w-[760px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(99,102,241,0.28) 0%, rgba(139,92,246,0.12) 40%, transparent 72%)',
            }}
          />
        </div>

        {/* Subtle starfield dot texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />

        {/* Phase 1: Glowing Circular Portal Ring */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div
            ref={portalRingRef}
            className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full border border-indigo-400/40 shadow-[0_0_80px_rgba(99,102,241,0.35),inset_0_0_60px_rgba(99,102,241,0.2)] flex items-center justify-center will-change-transform"
          >
            {/* Inner concentric delicate ring */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-indigo-300/20"
            />
            {/* Subtle glowing edge arc */}
            <div
              aria-hidden="true"
              className="absolute -inset-[1px] rounded-full opacity-70"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, rgba(99,102,241,0.45) 70deg, transparent 140deg, rgba(167,139,250,0.4) 240deg, transparent 320deg)',
                WebkitMask:
                  'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
                mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
              }}
            />

            <div
              ref={portalTextRef}
              className="relative z-10 flex flex-col items-center gap-2.5 text-center px-6"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.9)]" />
              <p className="font-display text-sm sm:text-base font-semibold tracking-[0.26em] uppercase text-white/90">
                Explore My World
              </p>
              <span className="text-[10px] tracking-[0.25em] uppercase text-indigo-300/75">
                Scroll to enter
              </span>
            </div>
          </div>
        </div>

        {/* Phase 2: Floating Glassmorphism Bubble Hub */}
        <div
          ref={hubRef}
          className="relative z-10 w-full max-w-5xl px-6 py-24 md:py-0 md:h-[78vh] md:max-h-[680px] flex flex-wrap items-center justify-center gap-5 sm:gap-7 md:block will-change-transform"
        >
          {/* Subtle hub eyebrow label on desktop */}
          <p className="w-full text-center text-[11px] font-medium tracking-[0.28em] uppercase text-indigo-300/60 mb-2 md:mb-0 md:absolute md:-top-4 md:left-0 md:right-0 pointer-events-none">
            Click a Bubble to Explore
          </p>

          {BUBBLES.map((bubble) => (
            <div
              key={bubble.id}
              className={`${bubble.position} flex items-center justify-center`}
            >
              {/* Layer 1: Continuous GSAP float */}
              <div className="bubble-float relative will-change-transform">
                {/* Layer 2: Dedicated GSAP burst / pop-back wrapper */}
                <div
                  ref={(el) => {
                    bubbleRefs.current[bubble.id] = el;
                  }}
                  className="will-change-transform"
                >
                  {/* Layer 3: Glassmorphism + interactive hover */}
                  <a
                    href={bubble.href}
                    onClick={(e) => handleBubbleClick(e, bubble)}
                    className={`group relative flex flex-col items-center justify-center text-center ${bubble.size} rounded-full bg-zinc-900/60 bg-gradient-to-br ${bubble.glow} backdrop-blur-xl border border-white/15 shadow-[0_0_45px_rgba(99,102,241,0.28)] transition-all duration-300 hover:scale-110 hover:border-indigo-400/70 hover:shadow-[0_0_65px_rgba(99,102,241,0.52)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 cursor-pointer`}
                  >
                    {/* Delicate inner top sheen */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle at 35% 22%, rgba(255,255,255,0.14), transparent 55%)',
                      }}
                    />
                    <span className="relative z-10 font-display text-sm sm:text-base md:text-lg font-semibold tracking-wide text-white transition-colors duration-300 group-hover:text-indigo-200">
                      {bubble.title}
                    </span>
                    <span className="relative z-10 mt-1 text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-zinc-400 transition-colors duration-300 group-hover:text-indigo-300/90">
                      {bubble.subtitle}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Portal overlay directly into document.body so ScrollTrigger pinning never clips it */}
      {activeSection &&
        createPortal(
          <SectionOverlay section={activeSection} onClose={handleClose} />,
          document.body
        )}
    </>
  );
}
