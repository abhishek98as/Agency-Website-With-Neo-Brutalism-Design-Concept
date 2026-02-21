"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ShoppingCart, Cloud, Brain, Cog, BarChart3 } from 'lucide-react';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: 'ECOMMERCE',
    description: 'Custom online stores that convert visitors into customers',
    icon: ShoppingCart,
    image: '/service-ecommerce.jpg',
  },
  {
    id: 2,
    title: 'CLOUD',
    description: 'Scalable cloud infrastructure and migration services',
    icon: Cloud,
    image: '/service-cloud.jpg',
  },
  {
    id: 3,
    title: 'AUTOMATION',
    description: 'Streamline workflows with intelligent automation',
    icon: Cog,
    image: '/service-automation.jpg',
  },
  {
    id: 4,
    title: 'ARTIFICIAL INTELLIGENCE',
    description: 'AI-powered solutions for modern businesses',
    icon: Brain,
    image: '/service-ai.jpg',
  },
  {
    id: 5,
    title: 'REAL-TIME DASHBOARDS',
    description: 'Data visualization and analytics platforms',
    icon: BarChart3,
    image: '/service-dashboard.jpg',
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const items = itemRefs.current.filter(Boolean);

    if (!section || !header || items.length === 0) return;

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

      // Items stagger animation
      items.forEach((item, index) => {
        gsap.fromTo(item,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
            }
          }
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-void py-20 md:py-32 z-20"
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative w-full px-6 md:px-10 max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-16 md:mb-24">
          <p className="text-xs font-medium tracking-widest text-white/50 mb-4">
            WHAT WE DO
          </p>
          <h2 className="text-section text-white">
            OUR <span className="text-neon">SERVICES</span>
          </h2>
        </div>

        {/* Services List */}
        <div className="space-y-0">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.id}
                ref={(el: HTMLAnchorElement | null) => { itemRefs.current[index] = el; }}
                href="/services"
                className="service-item group block border-t border-white/10 py-8 md:py-12"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6 md:gap-10">
                    {/* Number */}
                    <span className="text-sm font-bold text-white/30 w-8">
                      0{index + 1}
                    </span>

                    {/* Icon */}
                    <div className="hidden md:flex w-12 h-12 items-center justify-center border border-white/20 group-hover:border-black group-hover:bg-black transition-colors">
                      <Icon className="w-6 h-6 text-white group-hover:text-neon transition-colors" />
                    </div>

                    {/* Title */}
                    <span className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
                      {service.title}
                    </span>
                  </div>

                  {/* Arrow */}
                  <ArrowRight className="w-8 h-8 text-white/30 group-hover:text-black transition-colors transform group-hover:translate-x-2" />
                </div>

                {/* Description - shows on hover */}
                <div className="overflow-hidden h-0 group-hover:h-auto transition-all duration-300">
                  <p className="text-white/60 group-hover:text-black/70 mt-4 ml-16 md:ml-28 max-w-xl transition-colors">
                    {service.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Border */}
        <div className="border-t border-white/10" />

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="btn-brutal-outline inline-flex items-center gap-3"
          >
            VIEW ALL SERVICES
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

