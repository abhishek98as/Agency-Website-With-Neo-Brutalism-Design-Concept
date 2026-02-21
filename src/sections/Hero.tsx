"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const cornerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const orbit = orbitRef.current;
    const corners = cornerRefs.current.filter(Boolean);
    
    if (!section || !heading || !orbit) return;

    const ctx = gsap.context(() => {
      // Initial reveal animation
      const tl = gsap.timeline({ delay: 0.5 });
      
      // Animate heading letters
      const words = heading.querySelectorAll('.word');
      tl.fromTo(words, 
        { y: 100, opacity: 0, rotateX: -90 },
        { 
          y: 0, 
          opacity: 1, 
          rotateX: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: 'expo.out'
        }
      );

      // Animate orbit text
      tl.fromTo(orbit,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' },
        '-=0.6'
      );

      // Animate corner elements
      tl.fromTo(corners,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
        '-=0.4'
      );

      // Scroll-based exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.5,
        }
      });

      scrollTl.to(heading, {
        opacity: 0,
        scale: 0.9,
        y: -100,
        ease: 'none'
      });

      scrollTl.to(orbit, {
        opacity: 0,
        rotation: 180,
        ease: 'none'
      }, '<');

      scrollTl.to(corners, {
        opacity: 0,
        y: -30,
        ease: 'none'
      }, '<');

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-void overflow-hidden z-10"
    >
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Corner Info */}
      <div
        ref={(el) => { cornerRefs.current[0] = el; }}
        className="absolute top-24 left-6 md:left-10 text-xs font-medium tracking-widest text-white/50"
      >
        BASED IN BERLIN
      </div>
      
      <div
        ref={(el) => { cornerRefs.current[1] = el; }}
        className="absolute top-24 right-6 md:right-10 text-xs font-medium tracking-widest text-white/50"
      >
        ©2024
      </div>

      {/* Main Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div ref={headingRef} className="text-center relative">
          {/* Orbiting Text */}
          <div
            ref={orbitRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
          >
            <svg className="w-full h-full animate-orbit" viewBox="0 0 400 400">
              <defs>
                <path
                  id="orbitPath"
                  d="M 200, 200 m -150, 0 a 150,150 0 1,1 300,0 a 150,150 0 1,1 -300,0"
                  fill="none"
                />
              </defs>
              <text className="fill-white text-[11px] font-bold tracking-[0.3em] uppercase">
                <textPath href="#orbitPath">
                  CREATIVE SOLUTIONS • DIGITAL EXPERIENCES • INNOVATION • 
                </textPath>
              </text>
            </svg>
          </div>

          {/* Main Heading */}
          <h1 className="relative z-10">
            <span className="word block text-hero text-white">DIGITAL</span>
            <span className="word block text-hero text-white">AGENCY</span>
          </h1>
        </div>
      </div>

      {/* Bottom Corner */}
      <div
        ref={(el) => { cornerRefs.current[2] = el; }}
        className="absolute bottom-8 left-6 md:left-10"
      >
        <p className="text-xs font-medium tracking-widest text-white/50">
          SCROLL TO EXPLORE
        </p>
        <div className="mt-2 w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-neon rounded-full animate-bounce" />
        </div>
      </div>

      <div
        ref={(el) => { cornerRefs.current[3] = el; }}
        className="absolute bottom-8 right-6 md:right-10 text-right"
      >
        <p className="text-xs font-medium tracking-widest text-white/50">
          WEB • MOBILE • BRAND
        </p>
      </div>
    </section>
  );
}

