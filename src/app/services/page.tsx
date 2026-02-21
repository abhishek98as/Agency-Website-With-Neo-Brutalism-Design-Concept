'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ShoppingCart, 
  Cloud, 
  Brain, 
  Cog, 
  BarChart3, 
  ArrowRight,
  Check,
  Zap,
  Shield,
  Rocket
} from 'lucide-react';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: 'ECOMMERCE',
    subtitle: 'Online Stores That Convert',
    description: 'We build high-performance e-commerce platforms that turn visitors into loyal customers. From custom storefronts to seamless checkout experiences, we handle every aspect of your online business.',
    icon: ShoppingCart,
    image: '/service-ecommerce.jpg',
    features: [
      'Custom Shopify & WooCommerce Development',
      'Headless Commerce Solutions',
      'Payment Gateway Integration',
      'Inventory Management Systems',
      'Mobile-First Shopping Experience',
    ],
    stats: { value: '300%', label: 'Average ROI Increase' },
    color: 'neon',
  },
  {
    id: 2,
    title: 'CLOUD',
    subtitle: 'Scalable Infrastructure',
    description: 'Transform your business with cloud-native solutions. We design, migrate, and manage cloud infrastructure that scales with your growth while ensuring security and reliability.',
    icon: Cloud,
    image: '/service-cloud.jpg',
    features: [
      'AWS, Azure & GCP Architecture',
      'Cloud Migration Strategy',
      'Serverless Computing',
      'DevOps & CI/CD Pipelines',
      '24/7 Monitoring & Support',
    ],
    stats: { value: '99.9%', label: 'Uptime Guaranteed' },
    color: 'white',
  },
  {
    id: 3,
    title: 'AUTOMATION',
    subtitle: 'Work Smarter, Not Harder',
    description: 'Eliminate repetitive tasks and streamline your operations with intelligent automation. We build custom workflows that save time, reduce errors, and boost productivity.',
    icon: Cog,
    image: '/service-automation.jpg',
    features: [
      'Business Process Automation',
      'RPA (Robotic Process Automation)',
      'Workflow Optimization',
      'API Integrations',
      'Custom Automation Tools',
    ],
    stats: { value: '75%', label: 'Time Saved on Tasks' },
    color: 'neon',
  },
  {
    id: 4,
    title: 'ARTIFICIAL INTELLIGENCE',
    subtitle: 'Intelligence at Scale',
    description: 'Leverage the power of AI to gain insights, automate decisions, and create personalized experiences. From machine learning models to natural language processing, we bring AI to your business.',
    icon: Brain,
    image: '/service-ai.jpg',
    features: [
      'Machine Learning Models',
      'Natural Language Processing',
      'Computer Vision Solutions',
      'Predictive Analytics',
      'AI-Powered Chatbots',
    ],
    stats: { value: '10x', label: 'Faster Decision Making' },
    color: 'white',
  },
  {
    id: 5,
    title: 'REAL-TIME DASHBOARDS',
    subtitle: 'Data That Drives Action',
    description: 'Transform raw data into actionable insights with custom dashboards. Visualize KPIs, track performance, and make data-driven decisions in real-time.',
    icon: BarChart3,
    image: '/service-dashboard.jpg',
    features: [
      'Custom Analytics Dashboards',
      'Real-Time Data Visualization',
      'KPI Tracking & Reporting',
      'Interactive Charts & Graphs',
      'Multi-Source Data Integration',
    ],
    stats: { value: '5x', label: 'Faster Reporting' },
    color: 'neon',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'DISCOVERY',
    description: 'We dive deep into your business to understand your goals, challenges, and opportunities.',
    icon: Zap,
  },
  {
    number: '02',
    title: 'STRATEGY',
    description: 'We craft a tailored roadmap that aligns technology with your business objectives.',
    icon: Shield,
  },
  {
    number: '03',
    title: 'EXECUTION',
    description: 'We build, test, and deploy solutions with precision and attention to detail.',
    icon: Rocket,
  },
];

export default function ServicesPage() {
  const heroRef = useRef<HTMLElement>(null);
  const serviceRefs = useRef<(HTMLElement | null)[]>([]);
  const processRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      const heroElements = heroRef.current?.querySelectorAll('.animate-in');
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

      // Service sections animation
      serviceRefs.current.forEach((service) => {
        if (service) {
          const serviceElements = service.querySelectorAll('.service-animate');
          if (serviceElements.length > 0) {
            gsap.fromTo(serviceElements,
              { opacity: 0, y: 40 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                  trigger: service,
                  start: 'top 75%',
                }
              }
            );
          }
        }
      });

      // Process animation
      if (processRef.current) {
        const processElements = processRef.current.querySelectorAll('.process-step');
        if (processElements.length > 0) {
          gsap.fromTo(processElements,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.15,
              scrollTrigger: {
                trigger: processRef.current,
                start: 'top 80%',
              }
            }
          );
        }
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
          <p className="animate-in text-xs font-medium tracking-widest text-neon mb-6">
            OUR EXPERTISE
          </p>
          <h1 className="animate-in text-section text-white max-w-4xl">
            TECHNOLOGY SOLUTIONS FOR THE <span className="text-neon">MODERN</span> BUSINESS
          </h1>
          <p className="animate-in mt-8 text-lg md:text-xl text-white/60 max-w-2xl">
            From e-commerce to AI, we deliver cutting-edge solutions that drive growth 
            and transform how you do business.
          </p>
        </div>
      </section>

      {/* Services Detail Sections */}
      {services.map((service, index) => {
        const Icon = service.icon;
        const isReversed = index % 2 === 1;
        
        return (
          <section
            key={service.id}
            ref={(el) => { serviceRefs.current[index] = el; }}
            className="relative py-20 md:py-32 border-t border-white/10"
          >
            <div className="absolute inset-0 grid-pattern opacity-20" />
            
            <div className="relative w-full px-6 md:px-10 max-w-7xl mx-auto">
              <div className={`grid md:grid-cols-2 gap-12 md:gap-20 items-center ${isReversed ? 'md:flex-row-reverse' : ''}`}>
                {/* Content */}
                <div className={isReversed ? 'md:order-2' : ''}>
                  <div className="service-animate flex items-center gap-4 mb-6">
                    <div className={`w-14 h-14 flex items-center justify-center border-2 ${service.color === 'neon' ? 'border-neon' : 'border-white'}`}>
                      <Icon className={`w-7 h-7 ${service.color === 'neon' ? 'text-neon' : 'text-white'}`} />
                    </div>
                    <span className="text-6xl font-black text-white/10">0{index + 1}</span>
                  </div>
                  
                  <h2 className="service-animate text-4xl md:text-5xl font-black text-white mb-2">
                    {service.title}
                  </h2>
                  <p className={`service-animate text-lg font-medium ${service.color === 'neon' ? 'text-neon' : 'text-white/60'} mb-6`}>
                    {service.subtitle}
                  </p>
                  
                  <p className="service-animate text-white/70 leading-relaxed mb-8">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <ul className="service-animate space-y-3 mb-8">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-3 text-white/80">
                        <Check className={`w-5 h-5 ${service.color === 'neon' ? 'text-neon' : 'text-white'}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  {/* Stats */}
                  <div className="service-animate flex items-center gap-4 mb-8">
                    <span className={`text-4xl font-black ${service.color === 'neon' ? 'text-neon' : 'text-white'}`}>
                      {service.stats.value}
                    </span>
                    <span className="text-sm text-white/50 max-w-[100px]">
                      {service.stats.label}
                    </span>
                  </div>
                  
                  <Link
                    href="/contact"
                    className={`service-animate inline-flex items-center gap-2 font-bold tracking-wider ${
                      service.color === 'neon' 
                        ? 'text-neon hover:text-white' 
                        : 'text-white hover:text-neon'
                    } transition-colors group`}
                  >
                    GET STARTED
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                  </Link>
                </div>
                
                {/* Image */}
                <div className={`service-animate ${isReversed ? 'md:order-1' : ''}`}>
                  <div className="relative group">
                    <div className={`absolute inset-0 ${service.color === 'neon' ? 'bg-neon' : 'bg-white'} transform translate-x-4 translate-y-4 transition-transform group-hover:translate-x-6 group-hover:translate-y-6`} />
                    <img
                      src={service.image}
                      alt={service.title}
                      className="relative w-full aspect-video object-cover border-2 border-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Process Section */}
      <section
        ref={processRef}
        className="relative py-20 md:py-32 border-t border-white/10"
      >
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <div className="relative w-full px-6 md:px-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest text-neon mb-4">
              HOW WE WORK
            </p>
            <h2 className="text-section text-white">
              OUR <span className="text-neon">PROCESS</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="process-step relative p-8 border border-white/10 hover:border-neon transition-colors group"
                >
                  <span className="absolute top-4 right-4 text-5xl font-black text-white/5">
                    {step.number}
                  </span>
                  
                  <div className="w-12 h-12 flex items-center justify-center border border-neon mb-6">
                    <Icon className="w-6 h-6 text-neon" />
                  </div>
                  
                  <h3 className="text-2xl font-black text-white mb-4">
                    {step.title}
                  </h3>
                  
                  <p className="text-white/60 leading-relaxed">
                    {step.description}
                  </p>
                  
                  {/* Connector line */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-[2px] bg-white/10">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-neon rounded-full" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 border-t border-white/10">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <div className="relative w-full px-6 md:px-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            READY TO <span className="text-neon">TRANSFORM</span> YOUR BUSINESS?
          </h2>
          <p className="text-lg text-white/60 mb-10">
            Let's discuss how our technology solutions can help you achieve your goals.
          </p>
          <Link href="/contact" className="btn-brutal">
            START YOUR PROJECT
          </Link>
        </div>
      </section>
    </main>
  );
}


