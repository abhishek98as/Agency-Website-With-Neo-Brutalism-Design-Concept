'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Users, Globe, Target } from 'lucide-react';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Target,
    title: 'PURPOSE-DRIVEN',
    description: 'Every project starts with understanding your why. We build solutions that align with your vision and drive real results.',
  },
  {
    icon: Users,
    title: 'COLLABORATION',
    description: 'We work as an extension of your team. Transparent communication and shared goals are at the heart of everything we do.',
  },
  {
    icon: Award,
    title: 'EXCELLENCE',
    description: 'Good enough is never enough. We obsess over details and push boundaries to deliver work that exceeds expectations.',
  },
  {
    icon: Globe,
    title: 'INNOVATION',
    description: 'Technology evolves rapidly. We stay ahead of the curve, bringing cutting-edge solutions to every challenge.',
  },
];

const team = [
  {
    name: 'ALEX CHEN',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    name: 'SARAH MILLER',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    name: 'MARCUS JOHNSON',
    role: 'Tech Lead',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    name: 'EMMA WILSON',
    role: 'Strategy Director',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  },
];

const milestones = [
  { year: '2016', event: 'KROWN founded in Berlin' },
  { year: '2018', event: 'First major enterprise client' },
  { year: '2020', event: 'Expanded to 20+ team members' },
  { year: '2022', event: 'Opened London office' },
  { year: '2024', event: '150+ projects completed' },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLElement>(null);
  const teamRef = useRef<HTMLElement>(null);
  const milestonesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      const heroElements = heroRef.current?.querySelectorAll('.hero-animate');
      if (heroElements && heroElements.length > 0) {
        gsap.fromTo(heroElements,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
          }
        );
      }

      // Story section
      const storyElements = storyRef.current?.querySelectorAll('.story-animate');
      if (storyElements && storyElements.length > 0) {
        gsap.fromTo(storyElements,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            scrollTrigger: {
              trigger: storyRef.current,
              start: 'top 75%',
            }
          }
        );
      }

      // Values section
      const valueElements = valuesRef.current?.querySelectorAll('.value-card');
      if (valueElements && valueElements.length > 0) {
        gsap.fromTo(valueElements,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
              trigger: valuesRef.current,
              start: 'top 80%',
            }
          }
        );
      }

      // Team section
      const teamElements = teamRef.current?.querySelectorAll('.team-member');
      if (teamElements && teamElements.length > 0) {
        gsap.fromTo(teamElements,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
              trigger: teamRef.current,
              start: 'top 80%',
            }
          }
        );
      }

      // Milestones section
      const milestoneElements = milestonesRef.current?.querySelectorAll('.milestone');
      if (milestoneElements && milestoneElements.length > 0) {
        gsap.fromTo(milestoneElements,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
              trigger: milestonesRef.current,
              start: 'top 80%',
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="relative bg-void">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-[70vh] flex items-center pt-32 pb-20"
      >
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <div className="relative w-full px-6 md:px-10 max-w-7xl mx-auto">
          <p className="hero-animate text-xs font-medium tracking-widest text-neon mb-6">
            ABOUT US
          </p>
          <h1 className="hero-animate text-section text-white max-w-4xl">
            WE BUILD THE <span className="text-neon">FUTURE</span> OF DIGITAL
          </h1>
          <p className="hero-animate mt-8 text-lg md:text-xl text-white/60 max-w-2xl">
            KROWN is a digital agency born from a passion for technology and design. 
            We help businesses transform their digital presence and achieve extraordinary results.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section
        ref={storyRef}
        className="relative py-20 md:py-32 border-t border-white/10"
      >
        <div className="absolute inset-0 grid-pattern opacity-20" />
        
        <div className="relative w-full px-6 md:px-10 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            {/* Image */}
            <div className="story-animate relative group">
              <div className="absolute inset-0 bg-neon transform translate-x-4 translate-y-4 transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />
              <img
                src="/team-photo.jpg"
                alt="KROWN Team"
                className="relative w-full aspect-[4/3] object-cover border-2 border-white"
              />
            </div>
            
            {/* Content */}
            <div>
              <p className="story-animate text-xs font-medium tracking-widest text-neon mb-4">
                OUR STORY
              </p>
              <h2 className="story-animate text-3xl md:text-4xl font-black text-white mb-6">
                FROM BERLIN TO THE WORLD
              </h2>
              <div className="story-animate space-y-4 text-white/70 leading-relaxed">
                <p>
                  Founded in 2016 in the heart of Berlin, KROWN started with a simple mission: 
                  to create digital experiences that matter. What began as a small team of 
                  passionate designers and developers has grown into a full-service digital 
                  agency with a global reach.
                </p>
                <p>
                  Today, we're a team of 20+ creatives, strategists, and technologists who 
                  share a common goal – to push the boundaries of what's possible in the 
                  digital space. We've completed over 150 projects for clients ranging from 
                  ambitious startups to Fortune 500 companies.
                </p>
                <p>
                  Our approach combines strategic thinking with cutting-edge technology, 
                  ensuring every project we deliver not only looks exceptional but drives 
                  real business results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section
        ref={valuesRef}
        className="relative py-20 md:py-32 border-t border-white/10"
      >
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <div className="relative w-full px-6 md:px-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest text-neon mb-4">
              WHAT DRIVES US
            </p>
            <h2 className="text-section text-white">
              OUR <span className="text-neon">VALUES</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="value-card p-8 border border-white/10 hover:border-neon transition-colors group"
                >
                  <div className="w-14 h-14 flex items-center justify-center border border-neon mb-6 group-hover:bg-neon transition-colors">
                    <Icon className="w-7 h-7 text-neon group-hover:text-black transition-colors" />
                  </div>
                  
                  <h3 className="text-2xl font-black text-white mb-4">
                    {value.title}
                  </h3>
                  
                  <p className="text-white/60 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section
        ref={teamRef}
        className="relative py-20 md:py-32 border-t border-white/10"
      >
        <div className="absolute inset-0 grid-pattern opacity-20" />
        
        <div className="relative w-full px-6 md:px-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest text-neon mb-4">
              THE PEOPLE
            </p>
            <h2 className="text-section text-white">
              MEET THE <span className="text-neon">TEAM</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="team-member group"
              >
                <div className="relative overflow-hidden mb-4">
                  <div className="absolute inset-0 bg-neon transform translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />
                  <img
                    src={member.image}
                    alt={member.name}
                    className="relative w-full aspect-square object-cover border-2 border-white grayscale group-hover:grayscale-0 transition-all"
                  />
                </div>
                
                <h3 className="text-lg font-bold text-white">
                  {member.name}
                </h3>
                <p className="text-sm text-white/50">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section
        ref={milestonesRef}
        className="relative py-20 md:py-32 border-t border-white/10"
      >
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <div className="relative w-full px-6 md:px-10 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest text-neon mb-4">
              OUR JOURNEY
            </p>
            <h2 className="text-section text-white">
              KEY <span className="text-neon">MILESTONES</span>
            </h2>
          </div>
          
          <div className="space-y-0">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="milestone flex items-center gap-8 py-6 border-b border-white/10"
              >
                <span className="text-3xl md:text-4xl font-black text-neon w-24">
                  {milestone.year}
                </span>
                <span className="text-lg text-white/80">
                  {milestone.event}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 border-t border-white/10">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <div className="relative w-full px-6 md:px-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            WANT TO JOIN THE <span className="text-neon">TEAM</span>?
          </h2>
          <p className="text-lg text-white/60 mb-10">
            We're always looking for talented individuals who share our passion for digital excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-brutal">
              GET IN TOUCH
            </Link>
            <a 
              href="mailto:careers@krown.agency" 
              className="btn-brutal-outline"
            >
              VIEW OPEN POSITIONS
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}


