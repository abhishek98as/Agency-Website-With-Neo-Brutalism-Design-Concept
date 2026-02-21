"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'NOIR',
    category: 'Brand Identity',
    image: '/card-noir.jpg',
    bgColor: 'bg-black',
    textColor: 'text-white',
    accentColor: 'bg-neon',
  },
  {
    id: 2,
    title: 'LUMINA',
    category: 'Web Design',
    image: '/card-lumina.jpg',
    bgColor: 'bg-white',
    textColor: 'text-black',
    accentColor: 'bg-black',
  },
  {
    id: 3,
    title: 'VERTEX',
    category: 'Development',
    image: '/card-vertex.jpg',
    bgColor: 'bg-neon',
    textColor: 'text-black',
    accentColor: 'bg-white',
  },
];

export function Works() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cardsContainer = cardsContainerRef.current;
    const cards = cardRefs.current.filter(Boolean);

    if (!section || !header || !cardsContainer || cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(header,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          }
        }
      );

      // Card deck shuffle animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: `+=${cards.length * 100}%`,
          pin: true,
          scrub: 0.8,
          snap: {
            snapTo: (progress) => {
              const snapPoints = cards.map((_, i) => i / (cards.length - 1));
              return snapPoints.reduce((closest, point) =>
                Math.abs(point - progress) < Math.abs(closest - progress) ? point : closest
                , 0);
            },
            duration: { min: 0.2, max: 0.4 },
            delay: 0,
          }
        }
      });

      // Animate each card
      cards.forEach((card, index) => {
        if (index === 0) {
          // First card - stays then exits
          scrollTl.fromTo(card,
            { y: 0, scale: 1, opacity: 1 },
            { y: '-100vh', scale: 0.9, opacity: 0, ease: 'none' },
            0
          );
        } else if (index === cards.length - 1) {
          // Last card - enters and stays
          scrollTl.fromTo(card,
            { y: '100vh', scale: 0.9, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, ease: 'none' },
            (index - 1) / cards.length
          );
        } else {
          // Middle cards - enter then exit
          const enterStart = (index - 1) / cards.length;
          const exitStart = index / cards.length;

          scrollTl.fromTo(card,
            { y: '100vh', scale: 0.9, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, ease: 'none' },
            enterStart
          );

          scrollTl.to(card,
            { y: '-100vh', scale: 0.9, opacity: 0, ease: 'none' },
            exitStart
          );
        }
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-void z-30 overflow-hidden"
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Header */}
      <div
        ref={headerRef}
        className="absolute top-32 left-6 md:left-10 z-40"
      >
        <p className="text-xs font-medium tracking-widest text-white/50 mb-2">
          PORTFOLIO
        </p>
        <h2 className="text-sub text-white">
          SELECTED <span className="text-neon">WORKS</span>
        </h2>
      </div>

      {/* Cards Container */}
      <div
        ref={cardsContainerRef}
        className="absolute inset-0 flex items-center justify-center"
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            ref={(el) => { cardRefs.current[index] = el; }}
            className="absolute w-[85vw] md:w-[70vw] max-w-4xl"
            style={{ zIndex: projects.length - index }}
          >
            <div
              className={`relative ${project.bgColor} border-2 border-current overflow-hidden group`}
              style={{
                boxShadow: project.id === 2
                  ? '8px 8px 0px 0px #000000'
                  : project.id === 3
                    ? '8px 8px 0px 0px #FFFFFF'
                    : '8px 8px 0px 0px #CCFF00'
              }}
            >
              {/* Image */}
              <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className={`absolute inset-0 ${project.bgColor} opacity-40 mix-blend-multiply`} />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <div className="flex items-end justify-between">
                  <div>
                    <p className={`text-xs font-medium tracking-widest ${project.textColor} opacity-60 mb-2`}>
                      {project.category}
                    </p>
                    <h3 className={`text-5xl md:text-7xl font-black ${project.textColor}`}>
                      {project.title}
                    </h3>
                  </div>

                  {/* Circle Accent */}
                  <div className={`w-16 h-16 md:w-20 md:h-20 ${project.accentColor} rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                    <ArrowUpRight className={`w-8 h-8 ${project.id === 2 ? 'text-white' : project.id === 3 ? 'text-black' : 'text-black'}`} />
                  </div>
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className={`absolute inset-0 border-4 ${project.id === 2 ? 'border-black' : project.id === 3 ? 'border-white' : 'border-neon'} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
            </div>
          </div>
        ))}
      </div>

      {/* View All Link */}
      <div className="absolute bottom-6 right-6 md:right-10 z-40">
        <a
          href="#"
          className="group flex items-center gap-2 text-white hover:text-neon transition-colors"
        >
          <span className="text-sm font-bold tracking-widest">VIEW ALL PROJECTS</span>
          <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
      </div>
    </section>
  );
}

