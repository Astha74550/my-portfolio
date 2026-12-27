import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const progressWrapRef = useRef(null);
  const barRef = useRef(null);
  const counterRef = useRef(null);
  const cardRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useGSAP(
    () => {
      const counter = { val: 0 };

      gsap.set(titleRef.current, { yPercent: 100 });
      gsap.set(barRef.current, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(cardRef.current, { y: 40, scale: 0.92, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          onCompleteRef.current?.();
        },
      });

      // Phase 1: Masked text reveal, horizontal progress bar, and 0% -> 100% counter
      tl.to(titleRef.current, {
        yPercent: 0,
        duration: 0.8,
        ease: 'power4.out',
      })
        .to(
          barRef.current,
          {
            scaleX: 1,
            duration: 1.8,
            ease: 'power2.inOut',
          },
          '-=0.35'
        )
        .to(
          counter,
          {
            val: 100,
            duration: 1.8,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = `${Math.round(counter.val)}%`;
              }
            },
          },
          '<'
        );

      // Phase 2: Fade/slide out progress bar and reveal large cinematic card
      tl.to(progressWrapRef.current, {
        opacity: 0,
        y: -16,
        duration: 0.35,
        ease: 'power2.in',
      })
        .to(
          titleRef.current,
          {
            yPercent: -100,
            opacity: 0,
            duration: 0.4,
            ease: 'power3.in',
          },
          '<'
        )
        .to(
          cardRef.current,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
          },
          '-=0.1'
        );

      // Phase 3: Hold for 1.0s, then slightly zoom out/fade the card while wiping preloader up
      tl.to(
        cardRef.current,
        {
          scale: 1.08,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.inOut',
        },
        '+=1.0'
      ).to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.9,
          ease: 'expo.inOut',
        },
        '<'
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-[#050505] z-50 flex items-center justify-center overflow-hidden"
    >
      {/* Phase 1: Masked title, progress bar, and percentage counter */}
      <div className="flex flex-col items-center gap-7 w-full max-w-md px-6">
        <div className="overflow-hidden">
          <h1
            ref={titleRef}
            className="font-display text-3xl sm:text-5xl font-bold tracking-[0.2em] text-white uppercase text-center"
          >
            ASTHA PORTFOLIO
          </h1>
        </div>

        <div ref={progressWrapRef} className="w-full flex flex-col gap-3">
          <div className="h-[2px] w-full bg-white/15 overflow-hidden rounded-full">
            <div
              ref={barRef}
              className="h-full w-full bg-indigo-400 rounded-full"
            />
          </div>
          <div className="flex items-center justify-between text-xs tracking-[0.2em] uppercase text-zinc-400">
            <span>Loading</span>
            <span
              ref={counterRef}
              className="font-mono text-zinc-200 tabular-nums"
            >
              0%
            </span>
          </div>
        </div>
      </div>

      {/* Phase 2: Large cinematic glassmorphism card */}
      <div
        ref={cardRef}
        className="absolute pointer-events-none w-[90vw] max-w-2xl p-10 md:p-14 overflow-hidden bg-zinc-900/70 backdrop-blur-xl border border-white/15 rounded-3xl shadow-[0_0_90px_rgba(99,102,241,0.35)] text-center"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.3), rgba(139, 92, 246, 0.1) 45%, transparent 74%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center">
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-[0.22em] uppercase bg-gradient-to-b from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
            ASTHA
          </h2>
          <p className="mt-4 text-base sm:text-lg md:text-xl font-medium tracking-[0.18em] uppercase text-indigo-400">
            Creative Developer
          </p>
          <div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />
          <div className="mt-6 inline-flex items-center gap-2.5 text-xs sm:text-sm tracking-[0.2em] uppercase text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Entering Portfolio Experience
          </div>
        </div>
      </div>
    </div>
  );
}
