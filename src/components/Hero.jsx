import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const leftColRef = useRef(null);
  const photoFrameRef = useRef(null);
  const photoCardRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  const handleScrollToHub = (e) => {
    e.preventDefault();
    const hub = document.getElementById('portal-hub');
    if (hub) {
      hub.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

   useGSAP(
    () => {
      // Set initial states synchronously before paint to prevent FOUC
      gsap.set(photoCardRef.current, {
        x: 180,
        y: 60,
        rotation: 18,
        scale: 0.7,
        opacity: 0,
      });
      gsap.set('.hero-line', {
        yPercent: 110,
      });
      gsap.set('.hero-ui', {
        y: 20,
        opacity: 0,
      });

      const tl = gsap.timeline();

      // Phase 1: Image roll-in & magnetic snap/dock into the right side
      tl.to(photoCardRef.current, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 1.8,
        ease: 'back.out(1.0)',
        clearProps: 'transform',
      })
        // Phase 2: Butter-smooth masked text reveal (NO opacity/scale glitch!)
        .to(
          '.hero-line',
          {
            yPercent: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'expo.out',
          },
          '-=0.4'
        )
        // Phase 3: Supporting UI fade-in (status pill, bio, action buttons)
        .to(
          '.hero-ui',
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '-=0.7'
        );

      // NOVA-style scroll-linked zoom on the separate outer photo wrapper
      gsap.fromTo(
        photoFrameRef.current,
        { scale: 1, y: 0 },
        {
          scale: 1.18,
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      // Gentle parallax fade on the separate outer left column wrapper
      gsap.fromTo(
        leftColRef.current,
        { y: 0, opacity: 1 },
        {
          y: -60,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    },
    { scope: heroRef }
  );

  return (
    <>
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden bg-[#050505] pt-28 pb-16 px-6 sm:px-8"
      >
        {/* Subtle ambient indigo glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[560px] w-[560px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(99,102,241,0.38) 0%, rgba(139,92,246,0.12) 45%, transparent 72%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column (scroll parallax wrapper) */}
          <div ref={leftColRef} className="lg:col-span-7">
            <div className="flex flex-col items-start gap-6">
              {/* Glowing Status Pill */}
              <div className="hero-ui inline-flex items-center gap-2.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium tracking-[0.15em] uppercase text-indigo-300 shadow-[0_0_24px_rgba(99,102,241,0.2)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-400" />
                </span>
                Available for work
              </div>

              {/* Main Headline (masked line reveals) */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] text-white">
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line block origin-left">
                    Hi, I&apos;m{' '}
                    <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(99,102,241,0.5)]">
                      Astha
                    </span>
                  </span>
                </span>
                <span className="block overflow-hidden pb-2 -mb-1">
                  <span className="hero-line block origin-left">
                    MERN Stack Developer
                  </span>
                </span>
              </h1>

              {/* Short 2-line Intro */}
              <p className="hero-ui text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                BCA student building clean, responsive web applications with the
                MERN stack and modern frontend tools. Turning practical ideas
                into functional, user-friendly projects.
              </p>

              {/* CTA Buttons */}
              <div className="hero-ui flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#portal-hub"
                  onClick={handleScrollToHub}
                  className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-medium text-white shadow-[0_0_30px_rgba(99,102,241,0.45)] transition-all duration-300 hover:bg-indigo-400 hover:shadow-[0_0_40px_rgba(99,102,241,0.65)]"
                >
                  View Projects
                </a>
                <a
                  href="#portal-hub"
                  onClick={handleScrollToHub}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-zinc-200 transition-all duration-300 hover:border-indigo-400/50 hover:bg-white/10 hover:text-white"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Glowing Profile Frame (scroll zoom wrapper) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              ref={photoFrameRef}
              className="w-full max-w-sm will-change-transform"
            >
              <div
                ref={photoCardRef}
                className="relative w-full aspect-[4/5] rounded-3xl border border-white/15 shadow-[0_0_60px_rgba(99,102,241,0.28)] overflow-hidden bg-gradient-to-br from-zinc-900 via-[#0c0c18] to-indigo-950/60 will-change-transform"
              >
                {!imgError ? (
                  <img
                    src="/profile.jpg"
                    alt="Astha profile"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 text-center"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 35%, rgba(99,102,241,0.3), rgba(17,17,24,0.92) 60%, #050505 100%)',
                    }}
                  >
                    <div className="h-20 w-20 rounded-full border border-indigo-400/30 bg-indigo-500/10 flex items-center justify-center text-indigo-300 font-display text-3xl font-semibold shadow-[0_0_30px_rgba(99,102,241,0.25)]">
                      A
                    </div>
                    <p className="text-xs tracking-[0.2em] uppercase text-zinc-400">
                      Add /profile.jpg
                    </p>
                  </div>
                )}

                {/* Bottom vignette overlay to blend light photo backgrounds into #050505 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                />

                {/* Subtle inner edge vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl"
                  style={{
                    boxShadow: 'inset 0 0 55px rgba(5, 5, 5, 0.6)',
                  }}
                />

                {/* Floating badge at bottom corner */}
                <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950/75 px-3.5 py-1.5 backdrop-blur-md text-xs font-medium tracking-wide text-zinc-200 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.9)]" />
                  MERN Stack • Web Dev
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>    
    </>
  );
}
