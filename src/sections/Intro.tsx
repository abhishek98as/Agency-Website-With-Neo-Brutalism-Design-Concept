"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Intro() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const line = lineRef.current;
    const body = bodyRef.current;
    
    if (!section || !heading || !line || !body) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 0.5,
        }
      });

      // Entrance animation
      scrollTl.fromTo(heading,
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(line,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(body,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.2
      );

      // Exit animation
      scrollTl.to(heading,
        { y: '-50%', opacity: 0, ease: 'none' },
        0.7
      );

      scrollTl.to(line,
        { scaleX: 0, transformOrigin: 'right center', ease: 'none' },
        0.7
      );

      scrollTl.to(body,
        { y: -30, opacity: 0, ease: 'none' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-void flex flex-col justify-center z-20"
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative w-full px-6 md:px-10 max-w-7xl mx-auto">
        {/* Main Heading */}
        <h2
          ref={headingRef}
          className="text-section text-white leading-tight"
        >
          WE CREATE
          <br />
          <span className="text-stroke text-white">DIGITAL</span> EXPERIENCES
          <br />
          THAT <span className="text-neon">MATTER</span>
        </h2>

        {/* Divider Line */}
        <div
          ref={lineRef}
          className="w-full h-[1px] bg-white/20 my-10 md:my-16 origin-left"
        />

        {/* Body Text */}
        <p
          ref={bodyRef}
          className="max-w-2xl text-lg md:text-xl text-white/70 leading-relaxed"
        >
          We are a multidisciplinary team of designers, developers, and strategists 
          building brands for the future. From e-commerce platforms to AI-powered 
          solutions, we transform ideas into digital reality.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {[
            { number: '150+', label: 'PROJECTS' },
            { number: '50+', label: 'CLIENTS' },
            { number: '8+', label: 'YEARS' },
            { number: '12', label: 'AWARDS' },
          ].map((stat, index) => (
            <div key={index} className="text-center md:text-left">
              <p className="text-4xl md:text-5xl font-black text-neon">{stat.number}</p>
              <p className="text-xs font-medium tracking-widest text-white/50 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

